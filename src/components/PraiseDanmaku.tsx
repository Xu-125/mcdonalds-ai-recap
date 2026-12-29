import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { PRAISE_FEATURED, PRAISE_QUOTES } from '../data/galaxy';

type Lane = { indexes: number[]; reverse: boolean; baseSpeed: number };

const LANES: Lane[] = [
  { indexes: [0, 3, 6, 9, 11], reverse: false, baseSpeed: 122 },
  { indexes: [1, 4, 7, 10, 12], reverse: true, baseSpeed: 130 },
  { indexes: [2, 5, 8], reverse: false, baseSpeed: 116 },
];

const STARS: { x: number; y: number; s: number; d: number; c: string }[] = [
  { x: 6, y: 16, s: 5, d: 0, c: 'g' }, { x: 13, y: 72, s: 3, d: 1.3, c: 'r' },
  { x: 22, y: 26, s: 4, d: 2.4, c: 'g' }, { x: 31, y: 84, s: 6, d: 0.8, c: 'w' },
  { x: 39, y: 12, s: 3, d: 2.9, c: 'g' }, { x: 46, y: 68, s: 5, d: 1.7, c: 'r' },
  { x: 54, y: 22, s: 4, d: 3.2, c: 'g' }, { x: 61, y: 88, s: 3, d: 0.4, c: 'w' },
  { x: 68, y: 30, s: 6, d: 2.1, c: 'g' }, { x: 75, y: 76, s: 4, d: 1.1, c: 'r' },
  { x: 82, y: 18, s: 3, d: 3.5, c: 'g' }, { x: 88, y: 62, s: 5, d: 0.6, c: 'w' },
  { x: 93, y: 34, s: 4, d: 2.7, c: 'g' }, { x: 18, y: 48, s: 3, d: 3.8, c: 'w' },
  { x: 72, y: 52, s: 3, d: 1.9, c: 'g' }, { x: 97, y: 86, s: 4, d: 2.2, c: 'r' },
];

export default function PraiseDanmaku() {
  const [cheered, setCheered] = useState<{ key: string; n: number } | null>(null);
  const [spot, setSpot] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setInterval(() => {
      setSpot((i) => (i + 1) % PRAISE_FEATURED.length);
    }, reduce ? 7000 : 4200);
    return () => window.clearInterval(timer);
  }, []);

  const cheer = (key: string) => {
    setCheered({ key, n: Date.now() });
    window.setTimeout(() => {
      setCheered((prev) => (prev && prev.key === key && Date.now() - prev.n >= 780 ? null : prev));
    }, 850);
  };

  const featured = PRAISE_FEATURED[spot];

  return (
    <div className="praise-show">
      <div className="praise-aura" aria-hidden="true" />
      <div className="praise-stars" aria-hidden="true">
        {STARS.map((st, i) => (
          <span
            key={i}
            className={`praise-star praise-star--${st.c}`}
            style={{ left: `${st.x}%`, top: `${st.y}%`, '--sz': `${st.s}px`, '--delay': `${st.d}s` } as CSSProperties}
          />
        ))}
      </div>

      <div className="praise-spot" aria-live="polite">
        <div className="praise-spot-beam" aria-hidden="true" />
        <div className="praise-spot-inner" key={spot}>
          <span className="praise-spot-mark" aria-hidden="true">“</span>
          <p className="praise-spot-text">{featured.text}</p>
          <span className="praise-spot-by">— {featured.by}</span>
        </div>
        <div className="praise-spot-dots" role="tablist" aria-label="切换精选夸夸">
          {PRAISE_FEATURED.map((q, i) => (
            <button
              key={q.text + i}
              type="button"
              role="tab"
              aria-selected={i === spot}
              aria-label={`看第 ${i + 1} 句夸夸`}
              className={`praise-spot-dot ${i === spot ? 'is-on' : ''}`}
              onClick={() => setSpot(i)}
            />
          ))}
        </div>
      </div>

      <div className="danmaku-stage" aria-label="现场原声弹幕">
        {LANES.map((lane, li) => {
          const items = lane.indexes.map((idx) => PRAISE_QUOTES[idx]);
          const approxWidth = items.reduce((acc, q) => acc + q.text.length * 25 + q.by.length * 15 + 96, 0);
          const duration = `${Math.round(approxWidth / lane.baseSpeed)}s`;
          return (
            <div className={`dm-lane dm-lane--${li + 1}`} key={li}>
              <div
                className={`dm-track ${lane.reverse ? 'dm-track--reverse' : ''}`}
                style={{ animationDuration: duration }}
              >
                {[0, 1].map((copy) => (
                  <div className="dm-group" key={copy} aria-hidden={copy === 1}>
                    {items.map((q, qi) => {
                      const key = `${li}-${copy}-${qi}`;
                      const isCheered = cheered?.key === key;
                      return (
                        <button
                          type="button"
                          key={key}
                          className={`dm-pill dm-pill--${(qi + li) % 3} ${isCheered ? 'is-cheered' : ''}`}
                          tabIndex={copy === 1 ? -1 : 0}
                          onClick={() => cheer(key)}
                          aria-label={`${q.text}，${q.by}`}
                        >
                          <span className="dm-orn" aria-hidden="true" />
                          <span className="dm-text">{q.text}</span>
                          <span className="dm-by">{q.by}</span>
                          {isCheered && (
                            <span className="dm-burst" key={cheered.n} aria-hidden="true">
                              {Array.from({ length: 10 }).map((_, bi) => (
                                <i
                                  key={bi}
                                  style={{
                                    '--a': `${bi * 36}deg`,
                                    '--d': `${18 + (bi % 3) * 7}px`,
                                    '--i': bi,
                                  } as CSSProperties}
                                />
                              ))}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
