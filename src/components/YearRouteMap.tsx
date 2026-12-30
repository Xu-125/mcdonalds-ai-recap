import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CHINA_DOTS, MAP_CITIES } from '../data/chinaMap';
import CountUp from './CountUp';

type Stop = {
  id: string;
  no: string;
  city: string;
  date: string;
  num: number;
  tagCount: string;
  note: string;
  metrics: { value: string; label: string }[];
  x: number;
  y: number;
  labelPos: 'left' | 'top' | 'rightTop' | 'rightBottom';
  url: string;
  linkLabel: string;
};

const SH = MAP_CITIES.shanghai;
const STOPS: Stop[] = [
  {
    id: 'hz', no: '01', city: '杭州', date: '07.12', num: 297, tagCount: '297 人',
    note: '首届 · 台风天赶来',
    metrics: [
      { value: '297', label: '人到场' },
      { value: '60', label: '位现场加入' },
      { value: '24', label: '组共创' },
    ],
    x: MAP_CITIES.hangzhou[0], y: MAP_CITIES.hangzhou[1], labelPos: 'left',
    url: 'https://magic.solutionsuite.cn/html-box/vpf1NP4IVW1', linkLabel: '回顾 ↗',
  },
  {
    id: 'bj', no: '02', city: '北京', date: '07.25', num: 628, tagCount: '628 人',
    note: '52 张桌 · 90 分钟 44 件作品',
    metrics: [
      { value: '628', label: '人到场' },
      { value: '1095', label: '人报名' },
      { value: '106', label: '篇散场笔记' },
    ],
    x: MAP_CITIES.beijing[0], y: MAP_CITIES.beijing[1], labelPos: 'top',
    url: 'https://magic.solutionsuite.cn/html-box/vquNrajzYhI', linkLabel: '回顾 ↗',
  },
  {
    id: 'sh1', no: '03', city: '上海', date: '08.01', num: 50, tagCount: '50 人',
    note: '4 个主题 · 关起门聊了一下午',
    metrics: [
      { value: '50', label: '人闭门聊' },
      { value: '5', label: '小时' },
      { value: '500+', label: '张现场照片' },
    ],
    x: SH[0] - 3, y: SH[1] - 9, labelPos: 'rightTop',
    url: 'https://bytedance.feishuapp.com/app/app_17bcrm8gj31/', linkLabel: '回顾 ↗',
  },
  {
    id: 'sh2', no: '04', city: '上海', date: '12.28', num: 40, tagCount: '40+ 位',
    note: '100 分钟开造 · 又坐到一起',
    metrics: [
      { value: '40+', label: '位 Builder' },
      { value: '11', label: '组作品' },
      { value: '500', label: '个鸡腿' },
    ],
    x: SH[0] + 8, y: SH[1] + 6, labelPos: 'rightBottom',
    url: '#afterglow', linkLabel: '本期 ↓',
  },
];

const ROUTE = `M ${STOPS[0].x} ${STOPS[0].y} C 578 338, 528 286, ${STOPS[1].x} ${STOPS[1].y} C 612 266, 676 300, ${STOPS[2].x} ${STOPS[2].y} Q 624 361, ${STOPS[3].x} ${STOPS[3].y}`;

const MAP_VIEW = { x: 340, y: 165, w: 460, h: 270 };
const pos = (x: number, y: number): CSSProperties => ({
  left: `${((x - MAP_VIEW.x) / MAP_VIEW.w) * 100}%`,
  top: `${((y - MAP_VIEW.y) / MAP_VIEW.h) * 100}%`,
});

type MapDot = [number, number];
function buildFineDots(points: MapDot[]): MapDot[] {
  const out: MapDot[] = [...points];
  const seen = new Set(points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`));
  const add = (x: number, y: number) => {
    const k = `${x.toFixed(1)},${y.toFixed(1)}`;
    if (!seen.has(k)) {
      seen.add(k);
      out.push([x, y]);
    }
  };
  for (let i = 0; i < points.length; i += 1) {
    const [x, y] = points[i];
    for (let j = i + 1; j < points.length; j += 1) {
      const [x2, y2] = points[j];
      if (Math.abs(y2 - y) < 2 && x2 - x > 8 && x2 - x < 14) add((x + x2) / 2, y);
      if (Math.abs(x2 - x) < 2 && y2 - y > 8 && y2 - y < 14) add(x, (y + y2) / 2);
    }
  }
  return out;
}
const FINE_DOTS = buildFineDots(CHINA_DOTS).filter(
  ([x, y]) => x >= MAP_VIEW.x - 12 && x <= MAP_VIEW.x + MAP_VIEW.w + 12 && y >= MAP_VIEW.y - 12 && y <= MAP_VIEW.y + MAP_VIEW.h + 12,
);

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
    }, 1050);
    return () => window.clearInterval(timer);
  }, [lit, manual]);

  const pick = (i: number) => {
    setManual(true);
    setActive(i);
  };

  return (
    <div ref={rootRef} className={`year-route ${lit ? 'is-lit' : ''}`}>
      <div className="yrm-overview" aria-label="2026 年 AI 绝活大会数据概览">
        <div className="yrm-ov-main">
          <div className="yrm-ov-top">
            <span className="yrm-ov-kicker pixel">2026 · 这一年</span>
            <span className="yrm-ov-range pixel">07.12 <i>→</i> 12.28</span>
          </div>
          <div className="yrm-ov-hero">
            <div className="yrm-ov-people">
              <strong className="pixel"><CountUp value={1000} /><em>+</em></strong>
              <span>人次参与</span>
            </div>
            <div className="yrm-ov-tags">
              <span><b className="pixel">3</b> 座城市</span>
              <span><b className="pixel">4</b> 场活动</span>
              <span>杭州 · 北京 · 上海</span>
            </div>
          </div>
          <div className="yrm-timeline" aria-hidden="true">
            <span className="yrm-timeline-rail" />
            {STOPS.map((s) => (
              <span className={`yrm-tl-node ${active >= 0 && active === STOPS.indexOf(s) ? 'is-on' : ''}`} key={s.id}>
                <i />
                <b className="pixel">{s.date}</b>
                <em>{s.city}</em>
              </span>
            ))}
          </div>
        </div>

        <div className="yrm-minis">
          <div className="yrm-mini">
            <span className="yrm-mini-icon yrm-mini-icon--post" aria-hidden="true"><i /><i /><i /></span>
            <div className="yrm-mini-copy">
              <strong className="pixel"><CountUp value={106} /></strong>
              <span>篇散场帖子</span>
              <small>北京场笔记</small>
            </div>
          </div>
          <div className="yrm-mini">
            <span className="yrm-mini-icon yrm-mini-icon--photo" aria-hidden="true"><i /><i /><i /></span>
            <div className="yrm-mini-copy">
              <strong className="pixel"><CountUp value={500} /><em>+</em></strong>
              <span>张现场照片</span>
              <small>上海闭门场</small>
            </div>
          </div>
          <div className="yrm-mini">
            <span className="yrm-mini-icon yrm-mini-icon--chat" aria-hidden="true"><i /><i /><i /></span>
            <div className="yrm-mini-copy">
              <strong className="pixel"><CountUp value={184} /></strong>
              <span>条群内拉票</span>
              <small>杭州场共创</small>
            </div>
          </div>
          <div className="yrm-mini">
            <span className="yrm-mini-icon yrm-mini-icon--work" aria-hidden="true"><i /><i /><i /><i /></span>
            <div className="yrm-mini-copy">
              <strong className="pixel"><CountUp value={11} /></strong>
              <span>组现场作品</span>
              <small>12.28 开造</small>
            </div>
          </div>
        </div>
      </div>

      <div className="yrm-map">
        <div className="yrm-map-glow" aria-hidden="true" />
        <div className="yrm-radar" aria-hidden="true" />
        <svg viewBox={`${MAP_VIEW.x} ${MAP_VIEW.y} ${MAP_VIEW.w} ${MAP_VIEW.h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="2026 年 AI 绝活大会华东足迹局部地图：杭州、北京、上海，点击城市直达回顾">
          <defs>
            <linearGradient id="yrm-route-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ffb46e" />
              <stop offset="0.48" stopColor="#ffe8b3" />
              <stop offset="1" stopColor="#ffd08e" />
            </linearGradient>
          </defs>
          <g className="yrm-dots" aria-hidden="true">
            {FINE_DOTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="0.72" className={i % 17 === 0 ? 'is-twinkle' : undefined} />
            ))}
          </g>
          <ellipse className="yrm-orbit yrm-orbit--a" cx="588" cy="300" rx="152" ry="96" />
          <ellipse className="yrm-orbit yrm-orbit--b" cx="588" cy="300" rx="108" ry="68" />
          <path className="yrm-route-halo" d={ROUTE} />
          <path id="yrm-route-path" className="yrm-route" d={ROUTE} pathLength={1} />
          <circle className="yrm-comet" r="3.6">
            <animateMotion dur="4.8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </circle>
          <circle className="yrm-comet yrm-comet--late" r="2.6">
            <animateMotion dur="4.8s" begin="2.1s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </circle>
          <g className="yrm-plane" aria-hidden="true">
            <g transform="translate(-3 0) scale(0.42)">
              <path d="M 18 0 L 2 -3 L -2 -12 L -6 -12 L -4 -2 L -14 -2 L -17 -7 L -20 -7 L -18 0 L -20 7 L -17 7 L -14 2 L -4 2 L -6 12 L -2 12 L 2 3 Z" />
            </g>
            <animateMotion dur="11s" begin="-2.2s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </g>
          <g className="yrm-plane yrm-plane--late" aria-hidden="true">
            <g transform="translate(-3 0) scale(0.32)">
              <path d="M 18 0 L 2 -3 L -2 -12 L -6 -12 L -4 -2 L -14 -2 L -17 -7 L -20 -7 L -18 0 L -20 7 L -17 7 L -14 2 L -4 2 L -6 12 L -2 12 L 2 3 Z" />
            </g>
            <animateMotion dur="13s" begin="-7.4s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </g>
        </svg>
        {STOPS.map((s, i) => (
          <a
            key={s.id}
            className={`yrm-pin yrm-pin--${s.labelPos} ${active >= i ? 'is-seen' : ''} ${active === i ? 'is-on' : ''}`}
            style={pos(s.x, s.y)}
            href={s.url}
            target={s.url.startsWith('#') ? undefined : '_blank'}
            rel={s.url.startsWith('#') ? undefined : 'noreferrer'}
            onClick={() => pick(i)}
            aria-label={`${s.city} ${s.date} ${s.note}，点击直达当时回顾`}
          >
            <span className="yrm-pin-sparks" aria-hidden="true">
              {Array.from({ length: 8 }, (_, n) => (
                <i key={n} style={{ '--a': `${n * 45}deg`, '--i': n } as CSSProperties} />
              ))}
            </span>
            <span className="yrm-pin-dot" aria-hidden="true" />
            <span className="yrm-pin-tag pixel">
              <span>{s.city}</span>
              <em>{s.date}</em>
              <b>{s.tagCount}</b>
              <i className="yrm-pin-go" aria-hidden="true">↗</i>
            </span>
          </a>
        ))}
        <span className="yrm-longitude yrm-longitude--left pixel" aria-hidden="true">2026</span>
        <span className="yrm-longitude yrm-longitude--right pixel" aria-hidden="true">AI 绝活大会</span>
        <span className="yrm-map-hint pixel" aria-hidden="true"><i>⌖</i> 点击城市 · 直接回看现场 ↗</span>
      </div>

      <div className="yrm-side">
        <div className="yrm-side-head">
          <div>
            <p className="yrm-kicker pixel">三城四场 · 每一站都算数</p>
            <h3 className="yrm-title pixel">从杭州，到北京、上海</h3>
          </div>
          <span className="yrm-side-note pixel">点击卡片，回看当天 ↗</span>
        </div>
        <ol className="yrm-stops">
          {STOPS.map((s, i) => (
            <li key={s.id} className="yrm-stop-row">
              <a
                className={`yrm-card ${active >= i ? 'is-seen' : ''} ${active === i ? 'is-on' : ''}`}
                href={s.url}
                target={s.url.startsWith('#') ? undefined : '_blank'}
                rel={s.url.startsWith('#') ? undefined : 'noreferrer'}
                onClick={() => pick(i)}
                aria-label={`${s.city} ${s.date}，点击${s.linkLabel.replace('↗', '').replace('↓', '')}当时回顾`}
              >
                <span className="yrm-card-head">
                  <span className="yrm-card-no pixel">{s.no}</span>
                  <span className="yrm-card-date pixel">{s.date}</span>
                  <span className="yrm-card-city">{s.city}</span>
                  <span className="yrm-card-go pixel">{s.linkLabel}</span>
                </span>
                <span className="yrm-card-note">{s.note}</span>
                <span className="yrm-card-metrics">
                  {s.metrics.map((m) => (
                    <span className="yrm-metric" key={m.label}>
                      <b className="pixel">{m.value}</b>
                      <em>{m.label}</em>
                    </span>
                  ))}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
