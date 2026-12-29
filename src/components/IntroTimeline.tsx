import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';

const TOTAL = 57; // Nov 1 -> Dec 28
const START_DELAY = 480;
const DUR = 2300;
const DAY_W = 30;
const MONTH_GAP = 72;
const GHOST_BEFORE = 22;
const GHOST_AFTER = 20;
const R = 620;
const VIS = 0.9;
const BOUNDS = [0, 30, 61]; // Nov 1, Dec 1, Jan 1
const PERSPECTIVE = 1080;

function makeDays() {
  const out: { label: string; num: string }[] = [];
  for (let i = 0; i <= TOTAL; i += 1) {
    const d = new Date(2026, 10, 1);
    d.setDate(d.getDate() + i);
    out.push({ label: `${d.getMonth() + 1}月${d.getDate()}日`, num: String(d.getDate()).padStart(2, '0') });
  }
  return out;
}
const DAYS = makeDays();

type TickData = {
  i: number;
  x: number;
  h: number;
  kind: 'day' | 'month' | 'ghost';
  valid: boolean;
  dayLabel: string | null;
  monthLabel: string | null;
  hasLabel: boolean;
};

function rawHeight(i: number) {
  const a = Math.sin(i * 0.37 + 0.8) * 0.5 + 0.5;
  const b = Math.sin(i * 0.93 + 2.1) * 0.5 + 0.5;
  const c = Math.sin(i * 2.1 + 0.4) * 0.5 + 0.5;
  return Math.max(28, Math.min(104, 26 + 44 * a + 20 * b + 10 * c));
}

const TICKS: TickData[] = (() => {
  const out: TickData[] = [];
  let x = 0;
  for (let i = -GHOST_BEFORE; i <= TOTAL + GHOST_AFTER; i += 1) {
    if (i > -GHOST_BEFORE && BOUNDS.includes(i)) x += MONTH_GAP;
    const valid = i >= 0 && i <= TOTAL;
    const isMonth = i === 30 || i === 0;
    const dayLabel = valid ? DAYS[i].num : i === 61 ? '01' : null;
    const monthLabel = i === 0 ? '11月' : i === 30 ? '12月' : i === 61 ? '1月' : null;
    out.push({
      i,
      x,
      h: isMonth ? 122 : rawHeight(i),
      kind: valid ? (isMonth ? 'month' : 'day') : 'ghost',
      valid,
      dayLabel,
      monthLabel,
      hasLabel: valid || i === 61,
    });
    x += DAY_W;
  }
  return out;
})();

const DAY_X: number[] = Array.from({ length: TOTAL + 1 }, (_, i) => TICKS.find((t) => t.i === i)!.x);
const DAY_TO_TICK: number[] = Array.from({ length: TOTAL + 1 }, (_, i) => TICKS.findIndex((t) => t.i === i));
const START_X = DAY_X[0];
const END_X = DAY_X[TOTAL];

const nearestDay = (x: number) => {
  let lo = 0;
  let hi = TOTAL;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (DAY_X[mid] < x) lo = mid + 1; else hi = mid;
  }
  if (lo > 0 && Math.abs(DAY_X[lo - 1] - x) <= Math.abs(DAY_X[lo] - x)) return lo - 1;
  return lo;
};

const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const invEase = (p: number) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 22; i += 1) {
    const mid = (lo + hi) / 2;
    if (ease(mid) < p) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
};
const easeOut = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

type Phase = 'aim' | 'burst' | 'reveal';
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number };
type Bloom = { x: number; y: number; r: number; life: number; max: number; color: string };
type Ring = { x: number; y: number; r: number; life: number; max: number; color: string };
type Pending = { at: number; x: number; y: number; scale: number };
type TickEls = {
  wrap: HTMLDivElement | null;
  bar: HTMLElement | null;
  glow: HTMLElement | null;
  label: HTMLSpanElement | null;
};

const COLORS = ['#ffe9b0', '#ffd166', '#ff6f9c', '#ffb26b', '#fff5e0', '#ff4d6d', '#ff9ec4'];

function hexRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

export default function IntroTimeline({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const floorCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<{ celebrate: () => void } | null>(null);
  const phaseRef = useRef<Phase>('aim');
  const audioRef = useRef<AudioContext | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const gateDotRef = useRef<HTMLElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const tickEls = useRef<TickEls[]>(TICKS.map(() => ({ wrap: null, bar: null, glow: null, label: null })));

  const modeRef = useRef<'auto' | 'drag'>('auto');
  const elapsedRef = useRef(0);
  const scrollRef = useRef(START_X);
  const velRef = useRef(0);
  const dragRawRef = useRef<number | null>(null);
  const downRef = useRef({ x: 0, scroll: START_X, moved: false });
  const draggingRef = useRef(false);
  const ringTimerRef = useRef(0);
  const heldRef = useRef(0);
  const heldTargetRef = useRef(0);
  const finishScheduledRef = useRef(false);
  const finishTimerRef = useRef(0);
  const lastClickRef = useRef(0);
  const fireRef = useRef<() => void>(() => {});
  const camRef = useRef({ nx: 0, ny: 0 });
  const pluckRef = useRef({ p: new Float32Array(TICKS.length), v: new Float32Array(TICKS.length) });

  const [phase, setPhase] = useState<Phase>('aim');
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // --- audio ---
  const ensureAudio = () => {
    try {
      if (!audioRef.current) {
        const AC: typeof AudioContext | undefined = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AC) audioRef.current = new AC();
      }
      if (audioRef.current && audioRef.current.state === 'suspended') audioRef.current.resume().catch(() => {});
    } catch { /* ignore */ }
    return audioRef.current;
  };

  useEffect(() => {
    const ac = ensureAudio();
    if (!ac) return;
    const onState = () => setSoundOn(ac.state === 'running');
    onState();
    ac.addEventListener('statechange', onState);
    return () => ac.removeEventListener('statechange', onState);
  }, []);

  const clickSound = (k: number, final: boolean) => {
    const ac = audioRef.current;
    if (!ac || ac.state !== 'running') return;
    const t = ac.currentTime;
    try {
      const len = Math.floor(ac.sampleRate * 0.03);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      const src = ac.createBufferSource();
      src.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2600;
      bp.Q.value = 0.8;
      const cg = ac.createGain();
      cg.gain.setValueAtTime(0.085, t);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
      src.connect(bp).connect(cg).connect(ac.destination);
      src.start(t);
    } catch { /* ignore */ }

    const base = (final ? 1900 : 1500) * (1 + k * 0.028);
    const parts: [number, number, number, OscillatorType][] = [
      [base, final ? 0.32 : 0.11, final ? 0.05 : 0.024, 'sine'],
      [base * 3.02, final ? 0.18 : 0.05, final ? 0.016 : 0.008, 'sine'],
    ];
    parts.forEach(([freq, dur, vol, type]) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  };

  const fireworkSound = () => {
    const ac = audioRef.current;
    if (!ac || ac.state !== 'running') return;
    const t = ac.currentTime;
    try {
      const len = Math.floor(ac.sampleRate * 0.45);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
      const src = ac.createBufferSource();
      src.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600, t);
      filter.frequency.exponentialRampToValueAtTime(380, t + 0.4);
      filter.Q.value = 0.7;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      src.connect(filter).connect(gain).connect(ac.destination);
      src.start(t);
    } catch { /* ignore */ }
  };

  // --- fireworks canvas ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 10;
    let H = 10;
    let dpr = 1;
    const sparks: Spark[] = [];
    const blooms: Bloom[] = [];
    const rings: Ring[] = [];
    const pending: Pending[] = [];
    let clock = 0;
    let last = performance.now();
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(10, window.innerWidth);
      H = Math.max(10, window.innerHeight);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const addBurst = (x: number, y: number, scale = 1) => {
      const main = COLORS[Math.floor(Math.random() * COLORS.length)];
      blooms.push({ x, y, r: 46 * scale, life: 0, max: 1.9, color: main });
      rings.push({ x, y, r: 6 * scale, life: 0, max: 1.25, color: '#fff0c8' });
      const count = Math.round(70 + 32 * scale);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (70 + Math.random() * 120) * scale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: 1.1 + Math.random() * 1.05,
          color: i % 5 === 0 ? '#fff6dd' : i % 3 === 0 ? main : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: Math.random() > 0.72 ? 3 : 1.6,
        });
      }
    };

    fxRef.current = {
      celebrate: () => {
        const cx = W * 0.5;
        const cy = H * 0.44;
        addBurst(cx, cy, 1.55);
        const side = W < 640 ? 0.24 : 0.3;
        pending.push({ at: clock + 0.1, x: cx - W * side, y: H * 0.34, scale: 0.9 });
        pending.push({ at: clock + 0.18, x: cx + W * side, y: H * 0.3, scale: 1.0 });
        pending.push({ at: clock + 0.28, x: cx - W * 0.14, y: H * 0.24, scale: 0.7 });
        pending.push({ at: clock + 0.36, x: cx + W * 0.16, y: H * 0.5, scale: 0.8 });
      },
    };

    const render = (now: number, dt: number) => {
      ctx.clearRect(0, 0, W, H);

      for (let i = pending.length - 1; i >= 0; i -= 1) {
        if (clock >= pending[i].at) {
          addBurst(pending[i].x, pending[i].y, pending[i].scale);
          pending.splice(i, 1);
        }
      }

      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const r = rings[i];
        r.life += dt;
        if (r.life >= r.max) { rings.splice(i, 1); continue; }
        const k = r.life / r.max;
        const radius = r.r + k * Math.min(W, H) * 0.34;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${hexRgb(r.color)},${(1 - k).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, (1 - k) * 3.2);
        ctx.stroke();
      }

      for (let i = blooms.length - 1; i >= 0; i -= 1) {
        const b = blooms[i];
        b.life += dt;
        if (b.life >= b.max) { blooms.splice(i, 1); continue; }
        const ratio = 1 - b.life / b.max;
        const rad = b.r * (1.9 - ratio * 0.55);
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
        grad.addColorStop(0, `rgba(${hexRgb(b.color)},${(ratio * 0.26).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${hexRgb(b.color)},${(ratio * 0.1).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${hexRgb(b.color)},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(Math.floor(b.x - rad), Math.floor(b.y - rad), Math.ceil(rad * 2), Math.ceil(rad * 2));
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.max) { sparks.splice(i, 1); continue; }
        s.vx *= Math.pow(0.34, dt);
        s.vy = s.vy * Math.pow(0.36, dt) + 26 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const ratio = 1 - s.life / s.max;
        const blink = ratio < 0.4 ? (Math.sin(now * 0.032 + i) > -0.2 ? 1 : 0.35) : 1;
        const alpha = ratio * blink;
        const px = Math.round(s.x);
        const py = Math.round(s.y);
        ctx.fillStyle = `rgba(${hexRgb(s.color)},${(alpha * 0.3).toFixed(3)})`;
        ctx.fillRect(px - 2, py - 2, s.size + 4, s.size + 4);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(px, py, s.size, s.size);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };

    const tickFx = (now: number) => {
      raf = requestAnimationFrame(tickFx);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;
      render(now, dt);
    };

    if (reduceMotion) {
      const orig = fxRef.current.celebrate;
      fxRef.current = {
        celebrate: () => {
          orig();
          for (let i = 0; i < 40; i += 1) render(performance.now(), 0.016);
        },
      };
    } else {
      raf = requestAnimationFrame(tickFx);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const fire = useCallback(() => {
    if (phaseRef.current !== 'aim') return;
    phaseRef.current = 'burst';
    setPhase('burst');
    fxRef.current?.celebrate();
    fireworkSound();
    window.setTimeout(() => {
      phaseRef.current = 'reveal';
      setPhase('reveal');
    }, 330);
    window.setTimeout(() => onDone(), 1560);
  }, [onDone]);
  fireRef.current = fire;

  const skip = () => {
    if (phaseRef.current === 'reveal') return;
    phaseRef.current = 'reveal';
    setPhase('reveal');
    window.setTimeout(() => onDone(), 680);
  };

  // --- 3D drum scrubber loop (manual perspective projection to 2D) ---
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      scrollRef.current = END_X;
      if (dateRef.current) dateRef.current.textContent = DAYS[TOTAL].label;
      if (readoutRef.current) readoutRef.current.classList.add('is-final');
      const t = window.setTimeout(() => fireRef.current(), 420);
      return () => window.clearTimeout(t);
    }

    const stage = stageRef.current;
    const gate = gateRef.current;
    const floorCanvas = floorCanvasRef.current;
    const floorCtx = floorCanvas ? floorCanvas.getContext('2d') : null;
    if (!stage) return;

    const startT = performance.now();
    let raf = 0;
    let last = performance.now();
    let paintedDay = -1;
    let lastScroll = scrollRef.current;
    let rz = 0;
    let ry = 0;
    let rxCam = 0;
    let floorW = 0;
    let floorH = 0;
    let floorDpr = 0;
    const { p: pluck, v: pluckV } = pluckRef.current;

    const onCamMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      camRef.current.nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      camRef.current.ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    const onCamLeave = () => { camRef.current.nx = 0; camRef.current.ny = 0; };
    stage.addEventListener('pointermove', onCamMove);
    stage.addEventListener('pointerleave', onCamLeave);

    const impulse = (day: number, power: number) => {
      const centerIdx = DAY_TO_TICK[day];
      for (let d = -3; d <= 3; d += 1) {
        const idx = centerIdx + Math.round(d * 2);
        if (idx < 0 || idx >= TICKS.length) continue;
        const w = d === 0 ? 1 : Math.abs(d) === 1 ? 0.42 : Math.abs(d) === 2 ? 0.2 : 0.09;
        pluckV[idx] += power * w;
      }
      if (centerIdx - 1 >= 0) pluckV[centerIdx - 1] += power * 0.24;
      if (centerIdx + 1 < TICKS.length) pluckV[centerIdx + 1] += power * 0.24;
    };

    const paint = (now: number) => {
      const wpx = stage.clientWidth;
      const hpx = stage.clientHeight;
      if (!wpx || !hpx) return;
      const halfW = wpx / 2;
      const baseY = hpx * 0.56;
      const dtSec = Math.min((now - last) / 1000, 0.05);
      const scroll = scrollRef.current;
      const enter = easeOut(Math.min(1, (now - startT) / 880));

      const scrollVel = dtSec > 0 ? (scroll - lastScroll) / dtSec : 0;
      lastScroll = scroll;
      const rzT = Math.max(-0.075, Math.min(0.075, -scrollVel * 0.00055));
      rz += (rzT - rz) * Math.min(1, dtSec * 7);
      ry += (camRef.current.nx * 0.26 - ry) * Math.min(1, dtSec * 5);
      rxCam += (camRef.current.ny * 0.14 - rxCam) * Math.min(1, dtSec * 5);

      const rx = -0.3 + rxCam + (-0.52) * (1 - enter);
      const cy = Math.cos(ry);
      const syRot = Math.sin(ry);
      const crx = Math.cos(rx);
      const srx = Math.sin(rx);
      const crz = Math.cos(rz);
      const srz = Math.sin(rz);

      const proj = (wx: number, wy: number, wz: number) => {
        const x1 = wx * cy + wz * syRot;
        const z1 = -wx * syRot + wz * cy;
        const y2 = wy * crx - z1 * srx;
        const z2 = wy * srx + z1 * crx;
        const x3 = x1 * crz - y2 * srz;
        const y3 = x1 * srz + y2 * crz;
        const p = PERSPECTIVE / (PERSPECTIVE - z2);
        return { x: halfW + x3 * p, y: baseY + y3 * p, p };
      };

      // floor grid canvas
      if (floorCtx && floorCanvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (floorW !== wpx || floorH !== hpx || floorDpr !== dpr) {
          floorW = wpx; floorH = hpx; floorDpr = dpr;
          floorCanvas.width = Math.round(wpx * dpr);
          floorCanvas.height = Math.round(hpx * dpr);
        }
        floorCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        floorCtx.clearRect(0, 0, wpx, hpx);
        floorCtx.save();
        floorCtx.lineWidth = 1;
        const yFloor = 24;
        const shift = ((scroll * 0.7) % 150 + 150) % 150;
        for (let k = -18; k <= 18; k += 1) {
          const xw = k * 150 - shift;
          const far = proj(xw, yFloor, -1250);
          const nearP = proj(xw, yFloor, 120);
          if (far.p <= 0.1 || nearP.p <= 0.1) continue;
          const major = k % 3 === 0;
          floorCtx.strokeStyle = `rgba(255, 214, 160, ${major ? 0.17 : 0.075})`;
          floorCtx.beginPath();
          floorCtx.moveTo(far.x, far.y);
          floorCtx.lineTo(nearP.x, nearP.y);
          floorCtx.stroke();
        }
        for (let k = 0; k < 15; k += 1) {
          const zw = -1250 + k * 96;
          const a = proj(-2100, yFloor, zw);
          const b = proj(2100, yFloor, zw);
          if (a.p <= 0.1 || b.p <= 0.1) continue;
          const fade = Math.max(0.03, 0.2 * (1 - k / 15));
          floorCtx.strokeStyle = `rgba(255, 214, 160, ${fade.toFixed(3)})`;
          floorCtx.beginPath();
          floorCtx.moveTo(a.x, a.y);
          floorCtx.lineTo(b.x, b.y);
          floorCtx.stroke();
        }
        floorCtx.restore();
      }

      // gate (floating before the drum)
      const held = heldRef.current;
      if (gate) {
        const g = proj(0, 0, 150);
        gate.style.transform = `translate3d(${g.x.toFixed(2)}px, ${g.y.toFixed(2)}px, 0) scale(${(g.p * (0.88 + held * 0.46)).toFixed(3)})`;
      }

      const els = tickEls.current;
      const dt = Math.min(dtSec, 0.033);
      for (let idx = 0; idx < TICKS.length; idx += 1) {
        const t = TICKS[idx];
        const s = els[idx];
        if (!s.wrap) continue;
        const phi = (t.x - scroll) / R;
        const aphi = Math.abs(phi);
        if (aphi > VIS) {
          if (s.wrap.style.visibility !== 'hidden') {
            s.wrap.style.visibility = 'hidden';
            s.wrap.style.opacity = '0';
          }
          continue;
        }
        if (s.wrap.style.visibility === 'hidden') s.wrap.style.visibility = '';

        let pp = pluck[idx];
        let pv = pluckV[idx];
        if (pp !== 0 || pv !== 0) {
          const spring = 190;
          const damp = 12;
          pv += (-spring * pp - damp * pv) * dt;
          pp += pv * dt;
          if (Math.abs(pp) < 0.001 && Math.abs(pv) < 0.01) { pp = 0; pv = 0; }
          pluck[idx] = pp;
          pluckV[idx] = pv;
        }

        const c = Math.cos(phi);
        const sn = Math.sin(phi);
        const wx = R * sn;
        const wz = R * c - R;
        const edge = Math.max(0, 1 - aphi / VIS);
        const bell = aphi < 0.5 ? Math.pow(Math.cos((phi / 0.5) * (Math.PI / 2)), 2) : 0;
        const late = Math.min(1, Math.max(0, (now - startT - aphi * 280) / 540));
        const es = easeOut(late);
        const hWorld = t.h * (1 + pp * 0.95 + held * 0.5 * bell);

        const base = proj(wx, 0, wz);
        const top = proj(wx, -hWorld, wz);
        const op = (0.38 + 0.62 * Math.max(0, c)) * Math.pow(edge, 0.5) * (t.kind === 'ghost' ? 0.6 : 1);
        const fx = base.p * Math.max(0.34, Math.cos(phi + ry * 0.5));
        const heightPx = Math.max(2, base.y - top.y);
        const sy = (heightPx / t.h) * es;
        const lean = Math.atan2(top.x - base.x, Math.max(1, base.y - top.y));

        s.wrap.style.transform = `translate3d(${base.x.toFixed(2)}px, ${base.y.toFixed(2)}px, 0) rotate(${lean.toFixed(4)}rad) scale(${fx.toFixed(4)}, ${sy.toFixed(4)})`;
        s.wrap.style.opacity = (es * op).toFixed(3);
        s.wrap.style.zIndex = String(Math.round(120 + wz / 3));

        if (s.glow) {
          const gop = Math.min(1, Math.abs(pp) * 1.85 + held * 0.4 * bell + (t.kind === 'month' ? 0.16 * Math.max(0, c) : 0));
          s.glow.style.opacity = gop.toFixed(3);
        }
        if (s.bar) s.bar.classList.toggle('is-hot', pp > 0.12);
        if (s.label) {
          let lop: number;
          if (t.monthLabel) lop = Math.max(0.5 * Math.pow(Math.max(0, c), 2), held * bell);
          else if (t.dayLabel) lop = held * bell * (t.valid ? 1 : 0.4);
          else lop = held * bell;
          s.label.style.opacity = (es * Math.min(1, lop)).toFixed(3);
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dtSec = Math.min((now - last) / 1000, 0.05);
      last = now;

      let target: number;
      if (modeRef.current === 'auto') {
        elapsedRef.current += dtSec * 1000;
        const t = Math.max(0, Math.min(1, (elapsedRef.current - START_DELAY) / DUR));
        const e = ease(t);
        const pf = e * TOTAL;
        const lo = Math.min(TOTAL - 1, Math.floor(pf));
        const seg = pf - lo;
        const contX = DAY_X[lo] + (DAY_X[lo + 1] - DAY_X[lo]) * seg;
        target = DAY_X[nearestDay(contX)];
        if (t >= 1) target = END_X;
      } else {
        const raw = dragRawRef.current ?? scrollRef.current;
        target = DAY_X[nearestDay(Math.max(START_X - 40, Math.min(END_X + 40, raw)))];
      }

      const stiffness = 300;
      const damping = 24;
      const dt = Math.min(dtSec, 0.033);
      for (let s = 0; s < 2; s += 1) {
        const h = dt / 2;
        const a = (target - scrollRef.current) * stiffness - velRef.current * damping;
        velRef.current += a * h;
        scrollRef.current += velRef.current * h;
      }

      const ht = heldTargetRef.current;
      heldRef.current += (ht - heldRef.current) * Math.min(1, dt * 11);
      if (Math.abs(ht - heldRef.current) < 0.0015) heldRef.current = ht;

      const day = nearestDay(scrollRef.current);
      if (day !== paintedDay) {
        paintedDay = day;
        if (dateRef.current) dateRef.current.textContent = DAYS[day].label;
        if (readoutRef.current) readoutRef.current.classList.toggle('is-final', day >= TOTAL);
        const nowMs = performance.now();
        if (nowMs - lastClickRef.current > 22) {
          lastClickRef.current = nowMs;
          clickSound(day, day >= TOTAL);
        }
        impulse(day, day >= TOTAL ? 11 : 8);
        const els = tickEls.current;
        for (let idx = 0; idx < TICKS.length; idx += 1) {
          const el = els[idx].bar;
          if (!el) continue;
          el.classList.toggle('is-past', TICKS[idx].valid && TICKS[idx].i <= day);
        }
        if (dateRef.current && typeof dateRef.current.animate === 'function') {
          dateRef.current.animate(
            [{ opacity: 0.45, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 190, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
          );
        }
        if (gateDotRef.current && typeof gateDotRef.current.animate === 'function') {
          gateDotRef.current.animate(
            [{ transform: 'translate(-50%, -50%) scale(1.9)', opacity: 1 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.85 }],
            { duration: 240, easing: 'cubic-bezier(0.2, 1.2, 0.4, 1)' },
          );
        }
      }

      paint(now);

      if (modeRef.current === 'auto') {
        const t = Math.max(0, Math.min(1, (elapsedRef.current - START_DELAY) / DUR));
        if (t >= 1 && Math.abs(scrollRef.current - END_X) < 0.5 && !finishScheduledRef.current) {
          finishScheduledRef.current = true;
          finishTimerRef.current = window.setTimeout(() => fireRef.current(), 190);
        }
      }
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimerRef.current);
      window.clearTimeout(ringTimerRef.current);
      stage.removeEventListener('pointermove', onCamMove);
      stage.removeEventListener('pointerleave', onCamLeave);
    };
  }, []);

  // --- pointers: direct drum drag + long-press gyro lens ---
  const progress = () => Math.max(0, Math.min(1, (scrollRef.current - START_X) / (END_X - START_X)));

  const onStageDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (phaseRef.current !== 'aim') return;
    ensureAudio();
    draggingRef.current = true;
    modeRef.current = 'drag';
    downRef.current = { x: e.clientX, scroll: scrollRef.current, moved: false };
    dragRawRef.current = scrollRef.current;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    window.clearTimeout(ringTimerRef.current);
    ringTimerRef.current = window.setTimeout(() => { heldTargetRef.current = 1; }, 150);
  };
  const onStageMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - downRef.current.x;
    if (!downRef.current.moved && Math.abs(dx) > 5) {
      downRef.current.moved = true;
      window.clearTimeout(ringTimerRef.current);
      heldTargetRef.current = 0;
    }
    dragRawRef.current = downRef.current.scroll - dx;
  };
  const endScrub = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    window.clearTimeout(ringTimerRef.current);
    heldTargetRef.current = 0;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    dragRawRef.current = null;
    modeRef.current = 'auto';
    const p = progress();
    elapsedRef.current = START_DELAY + DUR * invEase(p);
    if (p >= 0.999 && !finishScheduledRef.current) {
      finishScheduledRef.current = true;
      finishTimerRef.current = window.setTimeout(() => fireRef.current(), 190);
    }
  };
  const onStageKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (phaseRef.current !== 'aim') return;
    const day = nearestDay(scrollRef.current);
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      elapsedRef.current = START_DELAY + DUR * invEase(Math.min(1, (day + 1) / TOTAL));
      modeRef.current = 'auto';
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      elapsedRef.current = START_DELAY + DUR * invEase(Math.max(0, (day - 1) / TOTAL));
      modeRef.current = 'auto';
    }
  };

  return (
    <div
      className={`intro intro--${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="开场时间轴"
      onPointerDown={() => { ensureAudio(); }}
    >
      <canvas ref={canvasRef} className="intro-fx" aria-hidden="true" />
      <div className="intro-flash" aria-hidden="true" />

      {!soundOn && phase === 'aim' && (
        <button
          type="button"
          className="intro-sound"
          onPointerDown={(e) => { e.stopPropagation(); ensureAudio(); }}
          onClick={(e) => { e.stopPropagation(); ensureAudio(); }}
        >
          开启滴答声
        </button>
      )}

      <div className="intro-inner sx3-inner">
        <div className="sx3-readout" ref={readoutRef}>
          <p className="sx3-year">2026</p>
          <span className="sx3-date" ref={dateRef} aria-live="polite">11月1日</span>
        </div>

        <div
          className="sx3-stage"
          ref={stageRef}
          role="slider"
          tabIndex={0}
          aria-label="3D 机械时间轴，拖动拨动，按住聚焦，松开自动走到 12 月 28 日"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext="11月1日"
          onPointerDown={onStageDown}
          onPointerMove={onStageMove}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onKeyDown={onStageKey}
        >
          <div className="sx3-glow-floor" aria-hidden="true" />
          <canvas className="sx3-floor-canvas" ref={floorCanvasRef} aria-hidden="true" />
          <div className="sx3-scene">
            <div className="sx3-rail" aria-hidden="true">
              {TICKS.map((t, idx) => (
                <div
                  key={`t${idx}`}
                  ref={(el) => { tickEls.current[idx].wrap = el; }}
                  className={`sx3-tick is-${t.kind}`}
                >
                  <i
                    ref={(el) => { tickEls.current[idx].glow = el; }}
                    className="sx3-bar-glow"
                    style={{ height: `${t.h}px` }}
                  />
                  <i
                    ref={(el) => { tickEls.current[idx].bar = el; }}
                    className="sx3-bar"
                    style={{ height: `${t.h}px` }}
                  />
                  {t.hasLabel && (
                    <span
                      ref={(el) => { tickEls.current[idx].label = el; }}
                      className={`sx3-label ${t.monthLabel ? 'is-month' : ''} ${t.valid ? '' : 'is-ghost'}`}
                      style={{ bottom: `${t.h + 14}px` }}
                    >
                      {t.monthLabel || t.dayLabel}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="sx3-gate" ref={gateRef} aria-hidden="true">
            <svg className="sx3-orbit o1" viewBox="-190 -190 380 380">
              <ellipse cx="0" cy="0" rx="168" ry="54" transform="rotate(-13)" className="orbit-base" />
              <ellipse cx="0" cy="0" rx="168" ry="54" transform="rotate(-13)" className="orbit-arc" />
            </svg>
            <svg className="sx3-orbit o2" viewBox="-190 -190 380 380">
              <ellipse cx="0" cy="0" rx="106" ry="34" transform="rotate(19)" className="orbit-base" />
              <ellipse cx="0" cy="0" rx="106" ry="34" transform="rotate(19)" className="orbit-arc" />
            </svg>
            <span className="sx3-stem" />
            <i className="sx3-gate-dot" ref={gateDotRef} />
          </div>
        </div>

        <p className="sx3-hint">{phase === 'aim' ? '拖动拨动 · 长按聚焦' : '\u00A0'}</p>
      </div>

      <button type="button" className="intro-skip" onClick={skip}>跳过</button>
    </div>
  );
}
