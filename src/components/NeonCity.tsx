import { useEffect, useRef } from 'react';

type Win = { x: number; y: number; w: number; color: string; phase: number; base: number };
type Tower = { x: number; w: number; h: number; front: boolean; rim: string; wins: Win[] };

const WARM = ['#ffd98a', '#ffb86b', '#ffe7b8'];
const NEON = ['#ff6fa8', '#63dcff', '#ffa8c8', '#ffd98a', '#b59cff'];

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function NeonCity() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const unit = 4;
    let w = 10;
    let h = 10;
    let towers: Tower[] = [];
    let raf = 0;

    const build = () => {
      const rand = seeded(Math.round(w * 113 + h * 19));
      towers = [];
      const row = (front: boolean) => {
        const minH = front ? Math.max(3, Math.round(h * 0.028)) : Math.max(6, Math.round(h * 0.06));
        const maxH = front ? Math.max(8, Math.round(h * 0.115)) : Math.max(12, Math.round(h * 0.2));
        let x = -Math.round(rand() * 6);
        while (x < w + 2) {
          const tw = 7 + Math.floor(rand() * 12);
          const th = minH + Math.floor(rand() * (maxH - minH + 1));
          const rimPick = rand();
          const rim = rimPick > 0.62 ? '#ff6fa8' : rimPick > 0.3 ? '#ffd98a' : '#63dcff';
          const wins: Win[] = [];
          const density = front ? 0.24 : 0.14;
          for (let wy = -th + 2; wy < -2; wy += 3) {
            for (let wx = x + 1; wx < x + tw - 1; wx += 2) {
              if (rand() < density) {
                const warm = rand() > 0.42;
                wins.push({
                  x: wx,
                  y: wy,
                  w: 1,
                  color: warm ? WARM[Math.floor(rand() * WARM.length)] : NEON[Math.floor(rand() * NEON.length)],
                  phase: rand() * Math.PI * 2,
                  base: 0.28 + rand() * 0.42,
                });
              }
            }
          }
          towers.push({ x, w: tw, h: th, front, rim, wins });
          x += tw + (rand() > 0.7 ? 1 : 0);
        }
      };
      row(false);
      row(true);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(12, Math.round(rect.width / unit));
      h = Math.max(12, Math.round(rect.height / unit));
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;
      build();
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(performance.now());
    });
    ro.observe(canvas);

    const hexRgb = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, w, h);

      // soft neon light pools sinking behind the skyline
      const pools: [number, number, string][] = [
        [w * 0.16, h * 0.98, '255,86,150'],
        [w * 0.82, h * 1.0, '92,204,255'],
        [w * 0.5, h * 1.02, '255,190,110'],
      ];
      pools.forEach(([px, py, rgb]) => {
        const rad = Math.max(w * 0.34, h * 0.5);
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(${rgb},0.14)`);
        g.addColorStop(0.5, `rgba(${rgb},0.06)`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      });

      const drawRow = (front: boolean) => {
        for (const t of towers) {
          if (t.front !== front) continue;
          const top = h - t.h;
          ctx.fillStyle = front ? '#2a0e17' : '#200911';
          ctx.fillRect(t.x, top, t.w, t.h);

          // neon rim light along the roof edge
          ctx.fillStyle = `rgba(${hexRgb(t.rim)},${front ? 0.34 : 0.22})`;
          ctx.fillRect(t.x, top, t.w, 1);

          // occasional vertical neon edge
          if (t.w > 10 && t.h > 4) {
            const side = t.x % 2 === 0 ? t.x : t.x + t.w - 1;
            ctx.fillStyle = `rgba(${hexRgb(t.rim)},0.16)`;
            ctx.fillRect(side, top + 1, 1, t.h - 1);
          }

          for (const win of t.wins) {
            const twinkle = 0.6 + 0.4 * Math.sin(now * 0.0009 + win.phase);
            const alpha = Math.max(0.06, win.base * twinkle);
            ctx.fillStyle = `rgba(${hexRgb(win.color)},${alpha.toFixed(3)})`;
            ctx.fillRect(win.x, h + win.y, win.w, 1);
          }
        }
      };

      drawRow(false);
      drawRow(true);

      // faint haze above the rooftops
      const haze = ctx.createLinearGradient(0, h * 0.66, 0, h);
      haze.addColorStop(0, 'rgba(255, 86, 150, 0)');
      haze.addColorStop(0.72, 'rgba(255, 86, 150, 0.035)');
      haze.addColorStop(1, 'rgba(255, 170, 140, 0.075)');
      ctx.fillStyle = haze;
      ctx.fillRect(0, Math.floor(h * 0.66), w, Math.ceil(h * 0.34));
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      render(now);
    };

    if (reduceMotion) render(performance.now());
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="neon-city" aria-hidden="true" />;
}
