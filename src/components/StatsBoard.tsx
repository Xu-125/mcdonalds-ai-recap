import { useEffect, useRef, useState } from 'react';
import { EVENT_STATS } from '../data/galaxy';

export default function StatsBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setProgress(1); return; }
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1250);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="stats-board" ref={ref} aria-label="活动数据一览">
      {EVENT_STATS.map((s) => (
        <div className="stat-cell" key={s.label}>
          <p className="stat-num pixel">
            <span>{Math.round(s.value * progress)}</span>
            <em>{s.suffix}</em>
          </p>
          <p className="stat-label pixel">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
