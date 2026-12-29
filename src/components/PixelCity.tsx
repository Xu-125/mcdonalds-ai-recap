import { useEffect, useRef } from 'react';

type WindowLit = {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  phase: number;
  speed: number;
  base: number;
  kind: 0 | 1; // 0 = window, 1 = neon sign strip
};

type Building = {
  x: number;
  w: number;
  h: number;
  front: boolean;
  antenna: boolean;
  antennaColor: string;
  windows: WindowLit[];
};

type Dust = {
  x: number;
  y: number;
  vy: number;
  sway: number;
  phase: number;
  color: string;
  size: number;
};

const NEON = ['#ff6fb5', '#5fe3ff', '#ffd166', '#b48cff', '#7cf2c8', '#ff9a73'];
const SIGN = ['#ff5fae', '#4fd8ff', '#b07cff', '#ffd166'];

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function PixelCity() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const unit = window.innerWidth < 640 ? 4 : 4;
    let w = 10;
    let h = 10;
    let buildings: Building[] = [];
    let dust: Dust[] = [];
    let raf = 0;

    const makeScene = () => {
      const rand = seeded(Math.round(w * 131 + h * 17));
      buildings = [];

      const buildRow = (front: boolean) => {
        const minH = front ? Math.max(4, Math.round(h * 0.035)) : Math.max(7, Math.round(h * 0.07));
        const maxH = front ? Math.max(9, Math.round(h * 0.13)) : Math.max(14, Math.round(h * 0.24));
        let x = -Math.round(rand() * 4);
        while (x < w + 2) {
          const bw = 6 + Math.floor(rand() * 9);
          const bh = minH + Math.floor(rand() * (maxH - minH + 1));
          const wins: WindowLit[] = [];
          const hasSign = rand() > 0.68;
          if (hasSign) {
            wins.push({
              x: x + 1,
              y: -bh + 1 + Math.floor(rand() * Math.max(1, bh - 5)),
              w: bw - 2,
              h: 1,
              color: SIGN[Math.floor(rand() * SIGN.length)],
              phase: rand() * Math.PI * 2,
              speed: 0.0012 + rand() * 0.0016,
              base: 1,
              kind: 1,
            });
          }
          // regular windows on a 2 x 3 grid
          for (let wy = -bh + 2; wy < -2; wy += 3) {
            for (let wx = x + 1; wx < x + bw - 1; wx += 2) {
              if (rand() < (front ? 0.36 : 0.24)) {
                wins.push({
                  x: wx,
                  y: wy,
                  w: 1,
                  h: 1,
                  color: NEON[Math.floor(rand() * NEON.length)],
                  phase: rand() * Math.PI * 2,
                  speed: 0.0009 + rand() * 0.0022,
                  base: 0.5 + rand() * 0.5,
                  kind: 0,
                });
              }
            }
          }
          const antenna = rand() > 0.74;
          buildings.push({
            x,
            w: bw,
            h: bh,
            front,
            antenna,
            antennaColor: NEON[Math.floor(rand() * NEON.length)],
            windows: wins,
          });
          x += bw + (rand() > 0.55 ? 1 : 0);
        }
      };

      buildRow(false);
      buildRow(true);

      dust = Array.from({ length: w < 150 ? 36 : 54 }, (_, i) => {
        const r2 = seeded(i * 97 + 11);
        return {
          x: r2() * w,
          y: r2() * h,
          vy: 0.25 + r2() * 0.85,
          sway: 0.3 + r2() * 0.8,
          phase: r2() * Math.PI * 2,
          color: NEON[Math.floor(r2() * NEON.length)],
          size: r2() > 0.7 ? 2 : 1,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(10, Math.round(rect.width / unit));
      h = Math.max(10, Math.round(rect.height / unit));
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;
      makeScene();
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(performance.now(), 0.016);
    });
    ro.observe(canvas);

    const hexRgb = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };

    const render = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // faint neon haze hugging the bottom edge
      const haze = ctx.createLinearGradient(0, h * 0.55, 0, h);
      haze.addColorStop(0, 'rgba(110, 70, 190, 0)');
      haze.addColorStop(0.7, 'rgba(120, 70, 190, 0.05)');
      haze.addColorStop(1, 'rgba(190, 90, 190, 0.1)');
      ctx.fillStyle = haze;
      ctx.fillRect(0, Math.floor(h * 0.55), w, Math.ceil(h * 0.45));

      // drifting pixels — tiny neon motes rising through the night
      dust.forEach((d) => {
        if (!reduceMotion) {
          d.y -= d.vy * dt;
          if (d.y < -2) {
            d.y = h + 1;
            d.x = ((d.x * 73 + 17) % w);
          }
        }
        const dx = Math.round(d.x + Math.sin(now * 0.0005 + d.phase) * d.sway);
        const dy = Math.round(d.y);
        const tw = 0.2 + 0.42 * (0.5 + 0.5 * Math.sin(now * 0.0016 + d.phase * 2.1));
        ctx.fillStyle = `rgba(${hexRgb(d.color)},${tw.toFixed(3)})`;
        ctx.fillRect(dx, dy, d.size, d.size);
      });

      const drawRow = (front: boolean) => {
        for (const b of buildings) {
          if (b.front !== front) continue;
          const top = h - b.h;
          ctx.fillStyle = front ? '#261b3b' : '#1c1430';
          ctx.fillRect(b.x, top, b.w, b.h);
          // faint roof edge so the silhouette reads
          ctx.fillStyle = front ? 'rgba(170,150,235,0.18)' : 'rgba(140,128,200,0.12)';
          ctx.fillRect(b.x, top, b.w, 1);

          if (b.antenna) {
            ctx.fillStyle = front ? '#2a1f42' : '#1e1633';
            ctx.fillRect(b.x + Math.floor(b.w / 2), top - 4, 1, 4);
            const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0022 + b.x));
            ctx.fillStyle = `rgba(${hexRgb(b.antennaColor)},${blink.toFixed(3)})`;
            ctx.fillRect(b.x + Math.floor(b.w / 2), top - 5, 1, 1);
          }

          for (const win of b.windows) {
            const flick = 0.55 + 0.45 * Math.sin(now * 0.001 * win.speed * 1000 + win.phase);
            const alpha = win.kind === 1
              ? win.base * (0.72 + 0.28 * Math.sin(now * 0.0012 + win.phase))
              : win.base * (0.4 + 0.6 * Math.max(0, flick));
            ctx.fillStyle = `rgba(${hexRgb(win.color)},${Math.max(0.08, alpha).toFixed(3)})`;
            ctx.fillRect(win.x, h + win.y, win.w, win.h);
          }
        }
      };

      drawRow(false);
      drawRow(true);
    };

    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      render(now, dt);
    };

    if (reduceMotion) render(performance.now(), 0.016);
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="pixel-city" aria-hidden="true" />;
}
