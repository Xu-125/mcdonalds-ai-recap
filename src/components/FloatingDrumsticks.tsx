import type { CSSProperties } from 'react';

const DRUMSTICKS = [
  { top: '4%', size: 54, dur: 29, delay: -3, rot: -12, op: 0.78 },
  { top: '12%', size: 38, dur: 35, delay: -17, rot: 10, op: 0.58 },
  { top: '20%', size: 68, dur: 26, delay: -9, rot: -8, op: 0.72 },
  { top: '27%', size: 43, dur: 32, delay: -24, rot: 16, op: 0.6 },
  { top: '34%', size: 76, dur: 30, delay: -14, rot: -15, op: 0.7 },
  { top: '40%', size: 40, dur: 36, delay: -6, rot: 8, op: 0.56 },
  { top: '46%', size: 60, dur: 27, delay: -20, rot: 14, op: 0.76 },
  { top: '52%', size: 48, dur: 33, delay: -2, rot: -10, op: 0.6 },
  { top: '58%', size: 72, dur: 31, delay: -27, rot: 12, op: 0.68 },
  { top: '64%', size: 42, dur: 34, delay: -11, rot: -18, op: 0.55 },
  { top: '70%', size: 64, dur: 25, delay: -16, rot: 9, op: 0.74 },
  { top: '76%', size: 46, dur: 37, delay: -29, rot: -7, op: 0.58 },
  { top: '82%', size: 58, dur: 28, delay: -8, rot: 16, op: 0.7 },
  { top: '88%', size: 40, dur: 34, delay: -21, rot: -14, op: 0.52 },
  { top: '92%', size: 54, dur: 30, delay: -13, rot: 7, op: 0.64 },
  { top: '8%', size: 34, dur: 39, delay: -31, rot: -4, op: 0.48 },
  { top: '48%', size: 36, dur: 38, delay: -34, rot: 18, op: 0.5 },
  { top: '86%', size: 70, dur: 29, delay: -25, rot: -9, op: 0.6 },
];

export default function FloatingDrumsticks() {
  return (
    <div className="drumstick-drift" aria-hidden="true">
      {DRUMSTICKS.map((d, i) => (
        <span
          key={i}
          className="drumstick-float"
          style={{
            '--y': d.top,
            '--size': `${d.size}px`,
            '--dur': `${d.dur}s`,
            '--delay': `${d.delay}s`,
            '--rot': `${d.rot}deg`,
            '--op': d.op,
          } as CSSProperties}
        >
          🍗
        </span>
      ))}
    </div>
  );
}
