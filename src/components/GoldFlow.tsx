import { useEffect, useRef } from 'react';

type Ribbon = {
  base: number;      // vertical position 0..1 of viewport height
  amp: number;       // vertical swing as fraction of height
  freq: number;      // wave cycles across the viewport
  speed: number;     // phase speed
  thick: number;     // core line width
  alpha: number;
  rgb: string;
  drift: number;     // slow vertical breathing offset
};

const RIBBONS: Ribbon[] = [
  { base: 0.79, amp: 0.055, freq: 1.35, speed: 0.11, thick: 1.6, alpha: 0.36, rgb: '255,214,139', drift: 0.018 },
  { base: 0.88, amp: 0.04, freq: 0.95, speed: -0.075, thick: 1.1, alpha: 0.28, rgb: '255,232,178', drift: 0.014 },
  { base: 0.94, amp: 0.032, freq: 1.7, speed: 0.06, thick: 2.2, alpha: 0.24, rgb: '243,181,79', drift: 0.02 },
  { base: 0.64, amp: 0.052, freq: 0.82, speed: -0.055, thick: 1.2, alpha: 0.17, rgb: '255,86,150', drift: 0.016 },
  { base: 0.5, amp: 0.05, freq: 1.12, speed: 0.04, thick: 1.0, alpha: 0.11, rgb: '96,210,255', drift: 0.012 },
  { base: 0.3, amp: 0.045, freq: 1.05, speed: 0.035, thick: 1.0, alpha: 0.14, rgb: '255,214,139', drift: 0.01 },
];

export default function GoldFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 10;
    let H = 10;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let clock = 0;

    const dust = Array.from({ length: 56 }, (_, i) => {
      const r = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
      const r2 = Math.abs(Math.sin(i * 78.233 + 1.7) * 12734.123) % 1;
      return {
        x: r,
        y: r2,
        vy: 0.008 + r2 * 0.016,
        vx: (r - 0.5) * 0.01,
        phase: r * Math.PI * 2,
        size: r > 0.8 ? 2.2 : 1.2,
        alpha: 0.2 + r2 * 0.45,
      };
    });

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

    const ribbonY = (r: Ribbon, x: number, t: number) => {
      const u = x / W;
      const wave = Math.sin(u * Math.PI * 2 * r.freq + t * r.speed) * 0.72
        + Math.sin(u * Math.PI * 2 * r.freq * 0.53 - t * r.speed * 0.6 + 1.4) * 0.28;
      const breathe = Math.sin(t * 0.07 + r.base * 9) * r.drift;
      return (r.base + breathe + wave * r.amp) * H;
    };

    const drawRibbon = (r: Ribbon, t: number) => {
      const steps = Math.max(40, Math.round(W / 22));
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, `rgba(${r.rgb},0)`);
      grad.addColorStop(0.16, `rgba(${r.rgb},${(r.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(${r.rgb},${r.alpha})`);
      grad.addColorStop(0.84, `rgba(${r.rgb},${(r.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r.rgb},0)`);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // wide soft halo
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const x = (i / steps) * W;
        const y = ribbonY(r, x, t);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${r.rgb},${(r.alpha * 0.16).toFixed(3)})`;
      ctx.lineWidth = r.thick * 9;
      ctx.lineCap = 'round';
      ctx.stroke();

      // mid glow pass
      ctx.strokeStyle = `rgba(${r.rgb},${(r.alpha * 0.36).toFixed(3)})`;
      ctx.lineWidth = r.thick * 3.4;
      ctx.stroke();

      // bright core
      ctx.strokeStyle = grad;
      ctx.lineWidth = r.thick;
      ctx.stroke();

      // travelling glints riding the ribbon
      ctx.fillStyle = '#fff4d6';
      for (let k = 0; k < 3; k += 1) {
        const gx = (((t * (0.035 + k * 0.012) + k * 0.37 + r.base) % 1) + 1) % 1;
        const x = gx * W;
        const y = ribbonY(r, x, t);
        const a = Math.sin(gx * Math.PI);
        if (a <= 0.02) continue;
        ctx.globalAlpha = Math.max(0, Math.min(1, a * r.alpha * 1.15));
        ctx.beginPath();
        ctx.arc(x, y, r.thick * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = Math.max(0, Math.min(1, a * r.alpha * 0.4));
        ctx.beginPath();
        ctx.arc(x, y, r.thick * 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    };

    const render = (t: number) => {
      ctx.clearRect(0, 0, W, H);

      // warm floor glow
      const floor = ctx.createLinearGradient(0, H * 0.62, 0, H);
      floor.addColorStop(0, 'rgba(243, 181, 79, 0)');
      floor.addColorStop(0.7, 'rgba(243, 181, 79, 0.045)');
      floor.addColorStop(1, 'rgba(255, 206, 126, 0.11)');
      ctx.fillStyle = floor;
      ctx.fillRect(0, Math.floor(H * 0.62), W, Math.ceil(H * 0.38));

      RIBBONS.forEach((r) => drawRibbon(r, t));

      // drifting gold dust
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      dust.forEach((d) => {
        if (!reduceMotion) {
          d.y -= d.vy * 0.6;
          d.x += d.vx * 0.2;
          if (d.y < -0.02) { d.y = 1.02; d.x = (d.x * 1.37 + 0.11) % 1; }
        }
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.4 + d.phase));
        const x = d.x * W;
        const y = d.y * H;
        ctx.fillStyle = `rgba(255, 224, 158, ${(d.alpha * tw * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, d.size * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 240, 205, ${(d.alpha * tw).toFixed(3)})`;
        ctx.fillRect(Math.round(x), Math.round(y), d.size, d.size);
      });
      ctx.restore();
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;
      render(clock);
    };

    if (reduceMotion) render(0);
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="gold-flow" aria-hidden="true" />;
}
