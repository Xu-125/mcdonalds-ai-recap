import { useEffect, useRef } from 'react';

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
};

type Bloom = { x: number; y: number; r: number; life: number; max: number; color: string };

type Rocket = {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
};

const PALETTE = ['#ffd98a', '#fff3d6', '#ffc27a', '#ff9f7a', '#f3c56b'];

function hexRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

export default function PixelSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const unit = window.innerWidth < 640 ? 3 : 4;
    let w = 10;
    let h = 10;
    const sparks: Spark[] = [];
    const blooms: Bloom[] = [];
    const rockets: Rocket[] = [];
    const dust = Array.from({ length: 68 }, (_, i) => ({
      x: ((i * 73) % 101) / 101,
      y: ((i * 37) % 97) / 97,
      depth: 0.25 + ((i * 19) % 70) / 100,
      phase: i * 1.7,
    }));
    const pointer = { x: -999, y: -999, active: false };
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let nextLaunch = last + 400;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(10, Math.round(rect.width / unit));
      h = Math.max(10, Math.round(rect.height / unit));
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(host);

    const burst = (x: number, y: number, radiusScale = 1) => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      blooms.push({ x, y, r: 34 * radiusScale, life: 0, max: 1.7, color });
      const count = 54 + Math.floor(Math.random() * 26);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = (18 + Math.random() * 28) * radiusScale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: 1.35 + Math.random() * 0.85,
          color: i % 5 === 0 ? '#fff3c4' : color,
          size: Math.random() > 0.76 ? 2 : 1,
        });
      }
    };

    const launch = (tx?: number, ty?: number) => {
      const leftSide = Math.random() > 0.45;
      const x = tx ?? (leftSide ? w * (0.08 + Math.random() * 0.24) : w * (0.82 + Math.random() * 0.13));
      rockets.push({
        x,
        y: ty !== undefined ? h + 4 : h + 3,
        vy: -(w < 130 ? 48 : 72) - Math.random() * 18,
        targetY: ty ?? h * (0.12 + Math.random() * 0.28),
        color: PALETTE[Math.floor(Math.random() * 3)],
      });
    };

    // Paint initial fireworks right away (including reduced-motion mode)
    burst(w * 0.17, h * 0.22, 0.95);
    burst(w * 0.88, h * 0.16, 0.88);
    burst(w * 0.3, h * 0.1, 0.7);
    sparks.forEach((s) => {
      s.life = Math.random() * 0.35;
      s.x += s.vx * s.life * 0.9;
      s.y += s.vy * s.life * 0.9;
    });

    const render = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // Ambient pixel stardust with depth parallax
      const pxOffset = pointer.active ? (pointer.x - w / 2) : 0;
      const pyOffset = pointer.active ? (pointer.y - h / 2) : 0;
      dust.forEach((d) => {
        const twinkle = 0.2 + 0.35 * (0.5 + 0.5 * Math.sin(now * 0.0012 + d.phase));
        ctx.fillStyle = `rgba(255,220,150,${twinkle * 0.42})`;
        const x = Math.round(d.x * w - pxOffset * 0.035 * d.depth);
        const y = Math.round(((d.y * h - now * 0.0018 * d.depth) % h + h) % h - pyOffset * 0.03 * d.depth);
        if (y > 20) ctx.fillRect(x, y, 1, 1);
      });

      // Rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy * dt;
        ctx.fillStyle = r.color;
        ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 3);
        ctx.fillStyle = 'rgba(255,217,138,0.35)';
        ctx.fillRect(Math.round(r.x), Math.round(r.y) + 4, 1, 2);
        if (r.y <= r.targetY) {
          burst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Soft warm blooms so pixel sparks blend with the film fireworks
      for (let i = blooms.length - 1; i >= 0; i -= 1) {
        const b = blooms[i];
        b.life += dt;
        if (b.life >= b.max) { blooms.splice(i, 1); continue; }
        const ratio = 1 - b.life / b.max;
        const rad = b.r * (1.5 - ratio * 0.45);
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
        grad.addColorStop(0, `rgba(${hexRgb(b.color)},${(ratio * 0.2).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${hexRgb(b.color)},${(ratio * 0.08).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${hexRgb(b.color)},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(Math.floor(b.x - rad), Math.floor(b.y - rad), Math.ceil(rad * 2), Math.ceil(rad * 2));
      }

      // Pixel sparks with square halos
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.max) {
          sparks.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(0.35, dt);
        p.vy = p.vy * Math.pow(0.38, dt) + 15 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const ratio = 1 - p.life / p.max;
        const blink = ratio < 0.35 ? (Math.sin(now * 0.03 + i) > -0.2 ? 1 : 0.35) : 1;
        const alpha = ratio * blink;
        const sx = Math.round(p.x);
        const sy = Math.round(p.y);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(${hexRgb(p.color)},${(alpha * 0.35).toFixed(3)})`;
        ctx.fillRect(sx, sy, p.size + 1, p.size + 1);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(sx, sy, p.size, p.size);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      if (now > nextLaunch) {
        nextLaunch = now + 1350 + Math.random() * 900;
        launch();
      }
      render(now, dt);
    };

    if (reduceMotion) {
      render(performance.now(), 0.016);
    } else {
      raf = requestAnimationFrame(tick);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / unit;
      pointer.y = (e.clientY - rect.top) / unit;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onClick = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('nav')) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / unit;
      const y = (e.clientY - rect.top) / unit;
      burst(x, y, 1.15);
      launch(Math.max(12, Math.min(w - 12, x + (Math.random() - 0.5) * 40)), Math.max(20, y - 24));
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });
    host.addEventListener('pointerdown', onClick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="pixel-sky" aria-hidden="true" />;
}
