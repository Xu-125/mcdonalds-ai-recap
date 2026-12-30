import type { CSSProperties } from 'react';

const BURSTS = [
  { left: '10%', top: '26%', size: 360, delay: '-0.6s', dur: '6.8s', color: '#ffd98a' },
  { left: '84%', top: '18%', size: 420, delay: '-2.4s', dur: '7.2s', color: '#ff9f7a' },
  { left: '48%', top: '8%', size: 340, delay: '-4.1s', dur: '6.4s', color: '#ffe6ad' },
  { left: '92%', top: '46%', size: 320, delay: '-5.2s', dur: '7.6s', color: '#ffd08e' },
  { left: '16%', top: '48%', size: 300, delay: '-3.4s', dur: '7.1s', color: '#ffc27a' },
  { left: '66%', top: '34%', size: 310, delay: '-1.2s', dur: '6.6s', color: '#ff8f7a' },
  { left: '34%', top: '22%', size: 280, delay: '-6.1s', dur: '7.8s', color: '#ffe9b8' },
  { left: '78%', top: '62%', size: 260, delay: '-0.2s', dur: '6.9s', color: '#ffd98a' },
  { left: '8%', top: '66%', size: 240, delay: '-4.8s', dur: '7.3s', color: '#ffb07a' },
];

const ROCKETS = [
  { left: '7%', delay: '-1.2s', dur: '5s', color: '#ffd98a' },
  { left: '25%', delay: '-3.1s', dur: '5.4s', color: '#ffb07a' },
  { left: '70%', delay: '-0.4s', dur: '5.1s', color: '#ffe2a4' },
  { left: '92%', delay: '-2.6s', dur: '5.6s', color: '#ff9f8a' },
  { left: '50%', delay: '-4.2s', dur: '5.3s', color: '#ffd08e' },
  { left: '38%', delay: '-1.8s', dur: '5.8s', color: '#ffd98a' },
];

const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  left: `${5 + ((i * 13) % 90)}%`,
  size: 2 + (i % 4),
  delay: `-${((i * 0.7) % 6).toFixed(1)}s`,
  dur: `${5 + (i % 4) * 1.2}s`,
  color: i % 3 === 0 ? '#ffe9b8' : i % 3 === 1 ? '#ffd08a' : '#ff9f7a',
}));

export default function FinaleFireworks() {
  return (
    <div className="finale-fx" aria-hidden="true">
      {BURSTS.map((b, idx) => (
        <span
          key={idx}
          className="fw-burst"
          style={{
            left: b.left,
            top: b.top,
            '--size': `${b.size}px`,
            '--delay': b.delay,
            '--dur': b.dur,
            '--color': b.color,
          } as CSSProperties}
        >
          <b className="fw-core" />
          <b className="fw-ring" />
          {Array.from({ length: 20 }, (_, i) => {
            const angle = i * (360 / 20);
            return (
              <i
                key={i}
                style={{
                  '--a': `${angle}deg`,
                  '--len': `${Math.round(b.size * (0.46 + (i % 3) * 0.07))}px`,
                  '--rdelay': `${(i % 4) * 0.06}s`,
                } as CSSProperties}
              />
            );
          })}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30 + 15;
            return (
              <em
                key={i}
                style={{
                  '--a': `${angle}deg`,
                  '--len': `${Math.round(b.size * (0.66 + (i % 2) * 0.1))}px`,
                  '--rdelay': `${0.1 + (i % 3) * 0.08}s`,
                } as CSSProperties}
              />
            );
          })}
        </span>
      ))}
      {ROCKETS.map((r, i) => (
        <span
          key={i}
          className="fw-rocket"
          style={{ left: r.left, '--delay': r.delay, '--dur': r.dur, '--color': r.color } as CSSProperties}
        />
      ))}
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="fw-ember"
          style={{ left: e.left, '--size': `${e.size}px`, '--delay': e.delay, '--dur': e.dur, '--color': e.color } as CSSProperties}
        />
      ))}
    </div>
  );
}
