import { useEffect, useRef } from 'react';

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number };
type Rocket = { x: number; y: number; vy: number; targetY: number; color: string };

const PALETTE = ['#ffd98a', '#ffe9b8', '#ffc27a', '#ff9f7a', '#f3c56b', '#ff7d6e'];

function rgbOf(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

export default function GlobalFireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let unit = window.innerWidth < 640 ? 3 : 4;
    let w = 10;
    let h = 10;
    let raf = 0;
    let last = performance.now();
    let nextLaunch = last + 900;

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];

    const resize = () => {
      unit = window.innerWidth < 640 ? 3 : 4;
      w = Math.max(80, Math.round(window.innerWidth / unit));
      h = Math.max(120, Math.round(window.innerHeight / unit));
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const burst = (x: number, y: number, scale = 1) => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = 42 + Math.floor(Math.random() * 20);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (16 + Math.random() * 24) * scale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: 1.25 + Math.random() * 0.7,
          color: i % 6 === 0 ? '#fff6da' : color,
          size: Math.random() > 0.8 ? 2 : 1,
        });
      }
    };

    const launch = () => {
      const leftBand = Math.random() > 0.45;
      const x = leftBand
        ? w * (0.04 + Math.random() * 0.24)
        : w * (0.74 + Math.random() * 0.22);
      rockets.push({
        x,
        y: h + 3,
        vy: -(h * 0.62 + Math.random() * h * 0.18),
        targetY: h * (0.1 + Math.random() * 0.26),
        color: PALETTE[Math.floor(Math.random() * 3)],
      });
    };

    const render = (dt: number, now: number) => {
      ctx.clearRect(0, 0, w, h);

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy * dt;
        ctx.fillStyle = r.color;
        ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 3);
        if (r.y <= r.targetY) {
          burst(r.x, r.y, 1);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.max) {
          sparks.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(0.34, dt);
        p.vy = p.vy * Math.pow(0.36, dt) + 13 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const ratio = 1 - p.life / p.max;
        const blink = ratio < 0.35 ? (Math.sin(now * 0.03 + i) > -0.25 ? 1 : 0.3) : 1;
        const alpha = ratio * blink;
        const sx = Math.round(p.x);
        const sy = Math.round(p.y);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(${rgbOf(p.color)},${(alpha * 0.28).toFixed(3)})`;
        ctx.fillRect(sx - 1, sy - 1, p.size + 2, p.size + 2);
        ctx.globalAlpha = Math.min(1, alpha * 0.95);
        ctx.fillStyle = p.color;
        ctx.fillRect(sx, sy, p.size, p.size);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (document.hidden) return;
      if (now >= nextLaunch) {
        nextLaunch = now + 1750 + Math.random() * 1250;
        launch();
      }
      render(dt, now);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const x = e.clientX / unit;
      const y = e.clientY / unit;
      burst(x, y, 0.85);
    };

    // Initial sky blooms so every scroll position sees fireworks right away
    burst(w * 0.16, h * 0.22, 1);
    burst(w * 0.86, h * 0.18, 0.95);
    burst(w * 0.5, h * 0.12, 0.85);
    sparks.forEach((s) => {
      s.life = Math.random() * 0.4;
      s.x += s.vx * s.life * 0.9;
      s.y += s.vy * s.life * 0.9;
    });

    if (reduceMotion) {
      render(0.016, performance.now());
    } else {
      raf = requestAnimationFrame(tick);
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={ref} className="global-fireworks" aria-hidden="true" />;
}
