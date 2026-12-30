import { useEffect, useRef, useState } from 'react';
import { CHINA_DOTS, MAP_CITIES } from '../data/chinaMap';

type Stop = {
  id: string;
  no: string;
  city: string;
  date: string;
  note: string;
  x: number;
  y: number;
  labelPos: 'left' | 'top' | 'rightTop' | 'rightBottom';
  url: string;
  linkLabel: string;
};

const SH = MAP_CITIES.shanghai;
const STOPS: Stop[] = [
  { id: 'hz', no: '01', city: '杭州', date: '07.12', note: '首届 · 297 人冒台风赶来', x: MAP_CITIES.hangzhou[0], y: MAP_CITIES.hangzhou[1], labelPos: 'left', url: 'https://magic.solutionsuite.cn/html-box/vpf1NP4IVW1', linkLabel: '回顾 ↗' },
  { id: 'bj', no: '02', city: '北京', date: '07.25', note: '1095 人报名 · 628 人到场', x: MAP_CITIES.beijing[0], y: MAP_CITIES.beijing[1], labelPos: 'top', url: 'https://magic.solutionsuite.cn/html-box/vquNrajzYhI', linkLabel: '回顾 ↗' },
  { id: 'sh1', no: '03', city: '上海', date: '08.01', note: '50 人闭门场 · 聊了 5 小时', x: SH[0] - 3, y: SH[1] - 9, labelPos: 'rightTop', url: 'https://bytedance.feishuapp.com/app/app_17bcrm8gj31/', linkLabel: '回顾 ↗' },
  { id: 'sh2', no: '04', city: '上海', date: '12.28', note: '40 多位 Builder · 又坐到一起', x: SH[0] + 8, y: SH[1] + 6, labelPos: 'rightBottom', url: '#afterglow', linkLabel: '本期 ↓' },
];

const ROUTE = `M ${STOPS[0].x} ${STOPS[0].y} L ${STOPS[1].x} ${STOPS[1].y} L ${STOPS[2].x} ${STOPS[2].y}`;
const RETURN_ROUTE = `M ${STOPS[2].x} ${STOPS[2].y} C ${STOPS[2].x + 14} ${STOPS[2].y - 12}, ${STOPS[3].x + 8} ${STOPS[3].y - 8}, ${STOPS[3].x} ${STOPS[3].y}`;

export default function YearRouteMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const [active, setActive] = useState(-1);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setLit(true);
      setActive(3);
      return;
    }
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      setLit(true);
      obs.disconnect();
      window.clearTimeout(fallback);
    };
    const obs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) go();
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    obs.observe(el);
    const fallback = window.setTimeout(go, 650);
    return () => {
      window.clearTimeout(fallback);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!lit || manual) return;
    let i = 0;
    setActive(0);
    const timer = window.setInterval(() => {
      i += 1;
      if (i >= STOPS.length) {
        window.clearInterval(timer);
        setActive(STOPS.length - 1);
        return;
      }
      setActive(i);
    }, 920);
    return () => window.clearInterval(timer);
  }, [lit, manual]);

  const pick = (i: number) => {
    setManual(true);
    setActive(i);
  };

  const progress = Math.max(0, active);

  return (
    <div ref={rootRef} className={`year-route ${lit ? 'is-lit' : ''}`}>
      <div className="yrm-map">
        <div className="yrm-map-glow" aria-hidden="true" />
        <svg viewBox="0 0 960 600" role="img" aria-label="2026 年 AI 绝活大会走过的城市路线：杭州、北京、上海">
          <g className="yrm-dots" aria-hidden="true">
            {CHINA_DOTS.map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="3.1" height="3.1" />
            ))}
          </g>
          <path className="yrm-route" d={ROUTE} pathLength={1} />
          <path className="yrm-route yrm-route--return" d={RETURN_ROUTE} pathLength={1} />
        </svg>
        {STOPS.map((s, i) => (
          <a
            key={s.id}
            className={`yrm-pin yrm-pin--${s.labelPos} ${active >= i ? 'is-seen' : ''} ${active === i ? 'is-on' : ''}`}
            style={{ left: `${(s.x / 960) * 100}%`, top: `${(s.y / 600) * 100}%` }}
            href={s.url}
            target={s.url.startsWith('#') ? undefined : '_blank'}
            rel={s.url.startsWith('#') ? undefined : 'noreferrer'}
            onClick={() => pick(i)}
            aria-label={`${s.city} ${s.date} ${s.note}，打开当时的回顾`}
          >
            <span className="yrm-pin-dot" aria-hidden="true" />
            <span className="yrm-pin-tag pixel">
              <span>{s.city}</span>
              <em>{s.date}</em>
            </span>
          </a>
        ))}
        <span className="yrm-longitude yrm-longitude--left pixel" aria-hidden="true">2026</span>
        <span className="yrm-longitude yrm-longitude--right pixel" aria-hidden="true">AI 绝活大会</span>
      </div>

      <div className="yrm-side">
        <p className="yrm-kicker pixel">这一年，走过的路</p>
        <h3 className="yrm-title pixel">从杭州，到北京、上海</h3>
        <ol className="yrm-stops">
          {STOPS.map((s, i) => (
            <li key={s.id} className="yrm-stop-row">
              <button
                type="button"
                className={`yrm-stop ${active >= i ? 'is-seen' : ''} ${active === i ? 'is-on' : ''}`}
                onClick={() => pick(i)}
                aria-pressed={active === i}
              >
                <span className="yrm-stop-no pixel">{s.no}</span>
                <span className="yrm-stop-main">
                  <span className="yrm-stop-head">
                    <strong>{s.city}</strong>
                    <em className="pixel">{s.date}</em>
                  </span>
                  <span className="yrm-stop-note">{s.note}</span>
                </span>
              </button>
              <a
                className="yrm-stop-link pixel"
                href={s.url}
                target={s.url.startsWith('#') ? undefined : '_blank'}
                rel={s.url.startsWith('#') ? undefined : 'noreferrer'}
              >
                {s.linkLabel}
              </a>
            </li>
          ))}
        </ol>
        <div className="yrm-progress" aria-hidden="true">
          <i style={{ width: `${((progress + 1) / STOPS.length) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
