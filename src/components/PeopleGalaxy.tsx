import { useEffect, useMemo, useRef } from 'react';
import type { FocusEvent as ReactFocusEvent, PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { GalaxyPerson } from '../data/galaxy';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const COUNTS = [4, 7, 9, 11, 12]; // 43

type Orbiter = {
  person: GalaxyPerson;
  ring: number;
  angle0: number;
  omega: number;
};

export default function PeopleGalaxy({ people }: { people: GalaxyPerson[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const floatCardRef = useRef<HTMLAnchorElement>(null);
  const floatImgRef = useRef<HTMLImageElement>(null);
  const floatNameRef = useRef<HTMLSpanElement>(null);

  const hoverRef = useRef<number | null>(null);
  const hoverIdxRef = useRef(-1);
  const hideTimerRef = useRef(0);
  const controlRef = useRef({ phaseDelta: 0, vel: 0 });
  const dragRef = useRef({ down: false, lastX: 0, moved: 0, velAt: 0 });
  const relayoutRef = useRef(true);

  const orbiters = useMemo<Orbiter[]>(() => {
    const out: Orbiter[] = [];
    let cursor = 0;
    COUNTS.forEach((count, ring) => {
      const ringShift = ring * 0.53;
      const omega = 0.09 * (1 - ring * 0.11);
      for (let s = 0; s < count; s += 1) {
        const person = people[cursor];
        if (person) out.push({ person, ring, angle0: (s / count) * Math.PI * 2 + ringShift, omega });
        cursor += 1;
      }
    });
    return out;
  }, [people]);

  const idToIdx = useMemo(() => {
    const m = new Map<number, number>();
    orbiters.forEach((o, i) => m.set(o.person.id, i));
    return m;
  }, [orbiters]);

  // imperative hover (no React re-renders on hover -> keeps the galaxy buttery smooth)
  const applyHover = (id: number | null) => {
    const prev = hoverRef.current;
    if (prev === id) return;
    hoverRef.current = id;
    const prevIdx = prev !== null ? idToIdx.get(prev) ?? -1 : -1;
    const nextIdx = id !== null ? idToIdx.get(id) ?? -1 : -1;
    hoverIdxRef.current = nextIdx;
    if (prevIdx >= 0) nodeRefs.current[prevIdx]?.classList.remove('is-active');
    if (nextIdx >= 0) {
      const el = nodeRefs.current[nextIdx];
      el?.classList.add('is-active');
      const person = orbiters[nextIdx].person;
      const card = floatCardRef.current;
      if (card) {
        card.setAttribute('href', person.url);
        card.setAttribute('aria-label', person.fullName);
      }
      if (floatImgRef.current && floatImgRef.current.getAttribute('src') !== media(person.avatar)) {
        floatImgRef.current.setAttribute('src', media(person.avatar));
      }
      if (floatNameRef.current) floatNameRef.current.textContent = person.fullName;
      card?.classList.add('is-on');
      card?.setAttribute('aria-hidden', 'false');
    } else {
      floatCardRef.current?.classList.remove('is-on');
      floatCardRef.current?.setAttribute('aria-hidden', 'true');
    }
    const stage = stageRef.current;
    if (stage) stage.classList.toggle('is-hovering', id !== null);
    relayoutRef.current = true;
  };

  const enterNode = (id: number) => {
    window.clearTimeout(hideTimerRef.current);
    applyHover(id);
  };
  const leaveNode = () => {
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      if (!dragRef.current.down) applyHover(null);
    }, 100);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = stage.clientWidth;
    let H = stage.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const n = orbiters.length;
    const x = new Float32Array(n);
    const y = new Float32Array(n);
    const scale = new Float32Array(n);
    const depth = new Float32Array(n);
    const thetaArr = new Float32Array(n);
    const omegaRatio = new Float32Array(n);
    const ringOf = new Int8Array(n);
    const hoverLv = new Float32Array(n);
    const labelOx = new Float32Array(n);
    const labelOy = new Float32Array(n);
    const labelOn = new Uint8Array(n);
    const lastZ = new Int16Array(n).fill(-999);
    const lastOp = new Float32Array(n).fill(-1);
    const ringParams: { rx: number; ry: number }[] = COUNTS.map(() => ({ rx: 100, ry: 50 }));
    let baseMin = 88;
    let isNarrow = false;

    for (let i = 0; i < n; i += 1) {
      omegaRatio[i] = orbiters[i].omega / 0.09;
      ringOf[i] = orbiters[i].ring;
    }

    // cached paint resources (rebuilt on measure only)
    let glowGrad: CanvasGradient | null = null;
    let bandGrads: CanvasGradient[] = [];
    let lineGrads: CanvasGradient[] = [];
    const starX = new Float32Array(64);
    const starY = new Float32Array(64);

    let clock = 0;
    let driftClock = 0;
    let timeScale = 1;
    let raf = 0;
    let last = performance.now();
    let frameNo = 0;
    let visible = true;
    let tiltX = 0;
    let tiltY = 0;
    let curX = 0;
    let curY = 0;
    let tiltOn = false;

    const onTiltMove = (e: PointerEvent) => {
      if (reduceMotion || dragRef.current.down) return;
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));
      tiltY = clamp(nx) * 20;
      tiltX = -clamp(ny) * 12;
      tiltOn = true;
    };
    const onTiltLeave = () => {
      tiltX = 0;
      tiltY = 0;
      tiltOn = true;
    };
    stage.addEventListener('pointermove', onTiltMove);
    stage.addEventListener('pointerleave', onTiltLeave);

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      isNarrow = W < 640;
      const maxRx = isNarrow ? W * 0.435 : Math.min(W * 0.435, 515);
      const maxRy = isNarrow ? Math.min(H * 0.41, maxRx * 1.7) : Math.min(H * 0.42, maxRx * 0.54);
      const f0 = isNarrow ? 0.5 : 0.37;
      for (let r = 0; r < COUNTS.length; r += 1) {
        const f = f0 + (1 - f0) * (r / (COUNTS.length - 1));
        ringParams[r] = { rx: maxRx * f, ry: maxRy * f };
      }
      baseMin = isNarrow ? 62 : 88;

      // rebuild cached gradients & star field
      const cx = W / 2;
      const cy = H / 2;
      const glowR = Math.min(W, H) * 0.44;
      glowGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, glowR);
      glowGrad.addColorStop(0, 'rgba(255, 218, 146, 0.34)');
      glowGrad.addColorStop(0.2, 'rgba(236, 108, 82, 0.2)');
      glowGrad.addColorStop(0.55, 'rgba(150, 32, 46, 0.1)');
      glowGrad.addColorStop(1, 'rgba(58, 16, 20, 0)');
      bandGrads = ringParams.map((rp) => {
        const g = ctx.createLinearGradient(0, cy - rp.ry, 0, cy + rp.ry);
        g.addColorStop(0, 'rgba(255, 224, 156, 0.025)');
        g.addColorStop(0.5, 'rgba(243, 197, 107, 0.055)');
        g.addColorStop(1, 'rgba(255, 228, 170, 0.18)');
        return g;
      });
      lineGrads = ringParams.map((rp) => {
        const g = ctx.createLinearGradient(0, cy - rp.ry, 0, cy + rp.ry);
        g.addColorStop(0, 'rgba(243, 197, 107, 0.07)');
        g.addColorStop(0.52, 'rgba(243, 197, 107, 0.18)');
        g.addColorStop(1, 'rgba(255, 224, 156, 0.5)');
        return g;
      });
      for (let k = 0; k < 64; k += 1) {
        starX[k] = (((k * 97.3) % 1000) / 1000) * W;
        starY[k] = (((k * 57.1) % 1000) / 1000) * H;
      }
      relayoutRef.current = true;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(stage);

    // warm up the avatars slightly before they scroll into view
    const preloadIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        stage.querySelectorAll<HTMLImageElement>('.gx-avatar img').forEach((img) => {
          img.loading = 'eager';
          img.decode?.().catch(() => {});
        });
        preloadIo.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    preloadIo.observe(stage);

    const computePositions = () => {
      const cx = W / 2;
      const cy = H / 2;
      const pd = controlRef.current.phaseDelta;
      for (let i = 0; i < n; i += 1) {
        const o = orbiters[i];
        const th = o.angle0 + clock * o.omega + pd * omegaRatio[i];
        thetaArr[i] = th;
        const rp = ringParams[o.ring];
        x[i] = cx + Math.cos(th) * rp.rx;
        y[i] = cy + Math.sin(th) * rp.ry;
        const d = (Math.sin(th) + 1) / 2;
        depth[i] = d;
        scale[i] = isNarrow
          ? 0.86 / (1 - 0.42 * (d - 0.5))
          : 0.92 / (1 - 0.5 * (d - 0.5));
      }
      controlRef.current.phaseDelta = 0;

      // gentle pairwise repulsion so avatars do not pile up at ring crossings
      const hi = hoverIdxRef.current;
      for (let iter = 0; iter < 2; iter += 1) {
        for (let i = 0; i < n; i += 1) {
          for (let j = i + 1; j < n; j += 1) {
            const dx = x[j] - x[i];
            const dy = y[j] - y[i];
            const d2 = dx * dx + dy * dy;
            const minD = baseMin * ((scale[i] + scale[j]) * 0.5);
            if (d2 < minD * minD && d2 > 0.0001) {
              const d = Math.sqrt(d2);
              const push = (minD - d) * 0.3;
              const ux = dx / d;
              const uy = dy / d;
              const pa = i === hi ? 0.15 : 1;
              const pb = j === hi ? 0.15 : 1;
              x[i] -= ux * push * pa;
              y[i] -= uy * push * pa;
              x[j] += ux * push * pb;
              y[j] += uy * push * pb;
            }
          }
        }
      }
    };

    const layoutLabels = () => {
      labelOn.fill(0);
      if (isNarrow) return;
      const hoverId = hoverRef.current;
      const order = Array.from({ length: n }, (_, i) => i);
      order.sort((a, b) => {
        const ah = orbiters[a].person.id === hoverId ? 1 : 0;
        const bh = orbiters[b].person.id === hoverId ? 1 : 0;
        if (ah !== bh) return bh - ah;
        return depth[b] - depth[a];
      });
      const ars = new Float32Array(n);
      const abL = new Float32Array(n);
      const abR = new Float32Array(n);
      const abT = new Float32Array(n);
      const abB = new Float32Array(n);
      const baseAr = isNarrow ? 27 : 36;
      for (let j = 0; j < n; j += 1) {
        const ar = baseAr * scale[j];
        ars[j] = ar;
        abL[j] = x[j] - ar; abR[j] = x[j] + ar;
        abT[j] = y[j] - ar; abB[j] = y[j] + ar;
      }
      const placed: { l: number; r: number; t: number; b: number }[] = [];
      const cx0 = W / 2;
      const cy0 = H / 2;
      for (let oi = 0; oi < n; oi += 1) {
        const i = order[oi];
        const person = orbiters[i].person;
        const isHover = person.id === hoverId;
        const p = { x: x[i], y: y[i], scale: scale[i] };
        const s = p.scale;
        const halfW = (Math.min(132, Math.max(24, person.name.length * 12.1)) + 12) * s * 0.5;
        const halfH = 8.5 * s;
        const ar = ars[i];
        const ux = p.x - cx0;
        const uy = (p.y - cy0) * 1.35;
        const ul = Math.hypot(ux, uy) || 1;
        const nx = ux / ul;
        const ny = uy / ul;
        const hOff = ar + halfW + 6;
        const vOff = ar + halfH + 4;
        const dX = ar + halfW * 0.62 + 6;
        const dY = ar + halfH * 0.7 + 4;
        const sx = Math.sign(nx || 1);
        const raw: [number, number][] = [
          [0, -vOff], [0, vOff], [hOff, 0], [-hOff, 0],
          [dX * sx, -dY], [dX * sx, dY], [-dX * sx, -dY], [-dX * sx, dY],
        ];
        raw.sort((a, b) => {
          const sa = (a[0] * nx + a[1] * ny) / (Math.hypot(a[0], a[1]) || 1);
          const sb = (b[0] * nx + b[1] * ny) / (Math.hypot(b[0], b[1]) || 1);
          return sb - sa;
        });
        let chosen: [number, number] | null = null;
        for (let c = 0; c < raw.length; c += 1) {
          const cand = raw[c];
          const lx = p.x + cand[0];
          const ly = p.y + cand[1];
          const box = { l: lx - halfW, r: lx + halfW, t: ly - halfH, b: ly + halfH };
          if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
          let hit = false;
          for (let j = 0; j < n; j += 1) {
            if (j === i) continue;
            const pad = 3;
            if (box.l < abR[j] + pad && box.r > abL[j] - pad && box.t < abB[j] + pad && box.b > abT[j] - pad) { hit = true; break; }
          }
          if (hit) continue;
          if (!isHover) {
            for (let q = 0; q < placed.length; q += 1) {
              const pl = placed[q];
              const pad = 3;
              if (box.l < pl.r + pad && box.r > pl.l - pad && box.t < pl.b + pad && box.b > pl.t - pad) { hit = true; break; }
            }
          }
          if (hit) continue;
          chosen = cand;
          placed.push(box);
          break;
        }
        if (chosen) {
          labelOn[i] = 1;
          labelOx[i] = chosen[0];
          labelOy[i] = chosen[1];
        }
      }
    };

    const drawCanvas = (now: number) => {
      const cx = W / 2;
      const cy = H / 2;
      ctx.clearRect(0, 0, W, H);
      if (glowGrad) {
        const glowR = Math.min(W, H) * 0.44;
        ctx.fillStyle = glowGrad;
        ctx.fillRect(cx - glowR, cy - glowR, glowR * 2, glowR * 2);
      }
      const hoverIdx = hoverIdxRef.current;
      const hovRing = hoverIdx >= 0 ? ringOf[hoverIdx] : -1;
      for (let r = 0; r < COUNTS.length; r += 1) {
        const rp = ringParams[r];
        const active = r === hovRing;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rp.rx, rp.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = bandGrads[r];
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rp.rx, rp.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = lineGrads[r];
        ctx.lineWidth = 1.1;
        ctx.stroke();
        if (active) {
          ctx.beginPath();
          ctx.ellipse(cx, cy, rp.rx, rp.ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 232, 190, 0.55)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        for (let k = 0; k < 18; k += 1) {
          const a = (k / 18) * Math.PI * 2 + driftClock * 0.04 * (1 - r * 0.08);
          const mx = Math.round(cx + Math.cos(a) * rp.rx);
          const my = Math.round(cy + Math.sin(a) * rp.ry);
          const md = Math.sin(a);
          const alpha = 0.14 + (md + 1) * 0.22 + (active ? 0.1 : 0);
          ctx.fillStyle = `rgba(255, 224, 156, ${alpha.toFixed(3)})`;
          const ms = md > 0.48 ? 3 : 2;
          ctx.fillRect(mx - (ms >> 1), my - (ms >> 1), ms, ms);
        }
      }
      const twBase = now * 0.0014;
      for (let k = 0; k < 64; k += 1) {
        const tw = 0.18 + 0.28 * (0.5 + 0.5 * Math.sin(twBase + k * 1.7));
        ctx.fillStyle = `rgba(255, 232, 186, ${tw.toFixed(3)})`;
        const big = k % 7 === 0;
        ctx.fillRect(Math.round(starX[k]), Math.round(starY[k]), big ? 3 : 2, big ? 3 : 2);
      }
      if (hoverIdx >= 0) {
        const hpX = x[hoverIdx];
        const hpY = y[hoverIdx];
        const drawThread = (tx: number, ty: number, alpha: number) => {
          ctx.strokeStyle = `rgba(255, 217, 138, ${alpha})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(hpX, hpY);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          const dist = Math.hypot(tx - hpX, ty - hpY);
          const steps = Math.max(2, Math.floor(dist / 16));
          ctx.fillStyle = `rgba(255, 232, 170, ${Math.min(1, alpha + 0.2)})`;
          for (let s = 1; s < steps; s += 1) {
            const f = s / steps;
            ctx.fillRect(Math.round(hpX + (tx - hpX) * f) - 1, Math.round(hpY + (ty - hpY) * f) - 1, 3, 3);
          }
        };
        drawThread(cx, cy, 0.5);
        const near: { i: number; d: number }[] = [];
        for (let i = 0; i < n; i += 1) {
          if (i === hoverIdx) continue;
          const d = Math.hypot(x[i] - hpX, y[i] - hpY);
          if (d < 280) near.push({ i, d });
        }
        near.sort((a, b) => a.d - b.d);
        for (let q = 0; q < Math.min(4, near.length); q += 1) {
          drawThread(x[near[q].i], y[near[q].i], 0.32);
        }
      }
    };

    const applyNodes = () => {
      const hoverId = hoverRef.current;
      for (let i = 0; i < n; i += 1) {
        const el = nodeRefs.current[i];
        if (!el) continue;
        const isHover = orbiters[i].person.id === hoverId;
        const target = isHover ? 1 : 0;
        let hl = hoverLv[i];
        hl += (target - hl) * Math.min(1, 0.18);
        if (Math.abs(target - hl) < 0.002) hl = target;
        hoverLv[i] = hl;
        const sc = scale[i] * (1 + 0.28 * hl);
        el.style.transform = `translate3d(${x[i].toFixed(1)}px, ${y[i].toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        const d = depth[i];
        const z = isHover ? 90 : d < 0.5
          ? Math.round(4 + d * 22)
          : Math.round(26 + (d - 0.5) * 78);
        if (lastZ[i] !== z) {
          lastZ[i] = z;
          el.style.zIndex = String(z);
        }
        const op = isHover ? 1 : 0.58 + d * 0.42;
        const opQ = Math.round(op * 50);
        if (lastOp[i] !== opQ) {
          lastOp[i] = opQ;
          el.style.opacity = opQ === 50 ? '1' : op.toFixed(2);
        }
        const lbl = labelRefs.current[i];
        if (lbl) {
          const show = !isNarrow && (labelOn[i] === 1 || isHover);
          const lOp = show ? 1 : 0;
          if (lbl.style.opacity !== String(lOp)) lbl.style.opacity = String(lOp);
          if (show) {
            lbl.style.transform = `translate3d(${(labelOx[i] / sc).toFixed(1)}px, ${(labelOy[i] / sc).toFixed(1)}px, 0) translate(-50%, -50%)`;
          }
        }
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;

      const drag = dragRef.current;
      const targetScale = hoverRef.current !== null ? 0.1 : drag.down ? 0.25 : 1;
      timeScale += (targetScale - timeScale) * Math.min(1, dt * 6);
      if (!reduceMotion) {
        clock += dt * timeScale;
        driftClock += dt * timeScale;
      }

      if (tiltOn && !reduceMotion && !drag.down && scene) {
        curX += (tiltX - curX) * Math.min(1, dt * 5);
        curY += (tiltY - curY) * Math.min(1, dt * 5);
        if (Math.abs(curX) < 0.02 && Math.abs(curY) < 0.02 && tiltX === 0 && tiltY === 0) {
          curX = 0;
          curY = 0;
          tiltOn = false;
        }
        scene.style.transform = `perspective(1500px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      } else if (drag.down && scene && (curX !== 0 || curY !== 0)) {
        curX += (0 - curX) * Math.min(1, dt * 7);
        curY += (0 - curY) * Math.min(1, dt * 7);
        scene.style.transform = `perspective(1500px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      }

      // drag momentum: after release the system keeps spinning and settles slowly
      if (!drag.down) {
        const v = controlRef.current.vel;
        if (Math.abs(v) > 0.00008) {
          controlRef.current.phaseDelta += v * dt * 60;
          controlRef.current.vel = v * Math.pow(0.94, dt * 60);
        } else if (v !== 0) {
          controlRef.current.vel = 0;
        }
      }

      computePositions();
      frameNo += 1;
      if (relayoutRef.current || frameNo % 5 === 0) {
        relayoutRef.current = false;
        layoutLabels();
      }
      applyNodes();
      drawCanvas(now);
    };

    computePositions();
    layoutLabels();
    applyNodes();
    drawCanvas(performance.now());
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      preloadIo.disconnect();
      hideTimerRef.current && window.clearTimeout(hideTimerRef.current);
      stage.removeEventListener('pointermove', onTiltMove);
      stage.removeEventListener('pointerleave', onTiltLeave);
    };
  }, [orbiters, idToIdx]);

  const onStageDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.gx-float-card')) return;
    window.clearTimeout(hideTimerRef.current);
    if (hoverRef.current !== null) applyHover(null);
    dragRef.current = { ...dragRef.current, down: true, lastX: e.clientX, moved: 0, velAt: performance.now() };
    void e;
  };
  const onStageMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.down) return;
    const dx = e.clientX - d.lastX;
    d.lastX = e.clientX;
    d.moved += Math.abs(dx);
    if (d.moved > 6) {
      if (stageRef.current && !stageRef.current.hasPointerCapture(e.pointerId)) {
        try { stageRef.current.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
      const delta = Math.max(-0.34, Math.min(0.34, dx * 0.0048));
      controlRef.current.phaseDelta += delta;
      controlRef.current.vel = delta;
      d.velAt = performance.now();
      stageRef.current?.classList.add('is-dragging');
      if (hoverRef.current !== null) applyHover(null);
    }
  };
  const onStageUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.down) return;
    d.down = false;
    if (performance.now() - d.velAt > 70) controlRef.current.vel = 0;
    window.setTimeout(() => { dragRef.current.moved = 0; }, 40);
    stageRef.current?.classList.remove('is-dragging');
    try { if (stageRef.current?.hasPointerCapture(e.pointerId)) stageRef.current.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };

  useEffect(() => {
    const onUp = () => {
      if (!dragRef.current.down) return;
      dragRef.current.down = false;
      if (performance.now() - dragRef.current.velAt > 70) controlRef.current.vel = 0;
      stageRef.current?.classList.remove('is-dragging');
      window.setTimeout(() => { dragRef.current.moved = 0; }, 40);
    };
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const preventDraggedClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const firstPerson = people[0];

  return (
    <div className="galaxy-wrap">
      <div
        ref={stageRef}
        className="people-galaxy"
        onPointerDown={onStageDown}
        onPointerMove={onStageMove}
        onPointerUp={onStageUp}
        onPointerCancel={onStageUp}
        onClickCapture={preventDraggedClick}
        onPointerLeave={() => { if (!dragRef.current.down) leaveNode(); }}
      >
        <div className="galaxy-scene" ref={sceneRef}>
          <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />
          <div className="galaxy-core" aria-hidden="true">
            <span className="galaxy-core-ring" />
            <span className="galaxy-core-orb" />
            <span className="galaxy-core-badge">
              <img src={media('joint-badge.png')} alt="AI 绝活大会" width={148} height={101} draggable={false} />
            </span>
          </div>

          {orbiters.map(({ person }, i) => (
            <a
              key={person.id}
              ref={(el) => { nodeRefs.current[i] = el; }}
              className="gx-node"
              href={person.url}
              target="_blank"
              rel="noreferrer"
              aria-label={person.fullName}
              onPointerEnter={(e) => { if (e.pointerType !== 'touch') enterNode(person.id); }}
              onFocus={(e: ReactFocusEvent<HTMLAnchorElement>) => {
                if (e.currentTarget.matches(':focus-visible')) enterNode(person.id);
              }}
              onBlur={() => leaveNode()}
            >
              <span className="gx-avatar">
                <img src={media(person.avatar)} alt="" loading="lazy" decoding="async" draggable={false} />
              </span>
              <span ref={(el) => { labelRefs.current[i] = el; }} className="gx-name pixel">{person.name}</span>
            </a>
          ))}
        </div>

        <a
          ref={floatCardRef}
          className="gx-float-card"
          href={firstPerson?.url ?? '#'}
          target="_blank"
          rel="noreferrer"
          aria-label={firstPerson?.fullName ?? ''}
          aria-hidden="true"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerEnter={() => window.clearTimeout(hideTimerRef.current)}
        >
          <img
            ref={floatImgRef}
            src={media(firstPerson?.avatar ?? 'avatar-esther-buer.webp')}
            alt=""
            className="gx-float-avatar"
          />
          <span ref={floatNameRef} className="gx-float-name pixel">{firstPerson?.fullName ?? ''}</span>
        </a>
      </div>

      <div className="galaxy-directory" aria-label="43 位同桌创作者名单">
        {people.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noreferrer" className="galaxy-dir-chip pixel">
            <span className="gx-dir-dot" aria-hidden="true" />
            {p.name}
          </a>
        ))}
      </div>
    </div>
  );
}
