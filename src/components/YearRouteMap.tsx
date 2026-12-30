import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CHINA_DOTS, MAP_CITIES } from '../data/chinaMap';
import CountUp from './CountUp';

type Stop = {
  id: string;
  no: string;
  city: string;
  date: string;
  count: string;
  num: number;
  unit: string;
  tagCount: string;
  note: string;
  chips: string[];
  x: number;
  y: number;
  labelPos: 'left' | 'top' | 'rightTop' | 'rightBottom';
  url: string;
  linkLabel: string;
};

const SH = MAP_CITIES.shanghai;
const STOPS: Stop[] = [
  {
    id: 'hz', no: '01', city: '杭州', date: '07.12',
    count: '297', num: 297, unit: '人', tagCount: '297 人',
    note: '首届 · 台风天赶来',
    chips: ['60 人现场加入', '24 组共创', '184 条群内拉票'],
    x: MAP_CITIES.hangzhou[0], y: MAP_CITIES.hangzhou[1], labelPos: 'left',
    url: 'https://magic.solutionsuite.cn/html-box/vpf1NP4IVW1', linkLabel: '回顾 ↗',
  },
  {
    id: 'bj', no: '02', city: '北京', date: '07.25',
    count: '628', num: 628, unit: '人', tagCount: '628 人',
    note: '1095 人报名，挤满会场',
    chips: ['52 张桌', '90 分钟 44 件作品', '106 篇散场笔记'],
    x: MAP_CITIES.beijing[0], y: MAP_CITIES.beijing[1], labelPos: 'top',
    url: 'https://magic.solutionsuite.cn/html-box/vquNrajzYhI', linkLabel: '回顾 ↗',
  },
  {
    id: 'sh1', no: '03', city: '上海', date: '08.01',
    count: '50', num: 50, unit: '人', tagCount: '50 人',
    note: '闭门场 · 关起门聊了一下午',
    chips: ['4 个主题', '5 小时', '500+ 张照片'],
    x: SH[0] - 3, y: SH[1] - 9, labelPos: 'rightTop',
    url: 'https://bytedance.feishuapp.com/app/app_17bcrm8gj31/', linkLabel: '回顾 ↗',
  },
  {
    id: 'sh2', no: '04', city: '上海', date: '12.28',
    count: '40+', num: 40, unit: '位 Builder', tagCount: '40+ 位',
    note: '回到麦当劳 · 又坐到一起',
    chips: ['11 组作品', '100 分钟开造', '500 个鸡腿'],
    x: SH[0] + 8, y: SH[1] + 6, labelPos: 'rightBottom',
    url: '#afterglow', linkLabel: '本期 ↓',
  },
];

const ROUTE = `M ${STOPS[0].x} ${STOPS[0].y} L ${STOPS[1].x} ${STOPS[1].y} L ${STOPS[2].x} ${STOPS[2].y}`;
const RETURN_ROUTE = `M ${STOPS[2].x} ${STOPS[2].y} C ${STOPS[2].x + 14} ${STOPS[2].y - 12}, ${STOPS[3].x + 8} ${STOPS[3].y - 8}, ${STOPS[3].x} ${STOPS[3].y}`;
const MAP_VIEW = { x: 340, y: 165, w: 460, h: 270 };
const LOCAL_DOTS = CHINA_DOTS.filter(([x, y]) => x >= MAP_VIEW.x - 24 && x <= MAP_VIEW.x + MAP_VIEW.w + 24 && y >= MAP_VIEW.y - 24 && y <= MAP_VIEW.y + MAP_VIEW.h + 24);
const pos = (x: number, y: number) => ({
  left: `${((x - MAP_VIEW.x) / MAP_VIEW.w) * 100}%`,
  top: `${((y - MAP_VIEW.y) / MAP_VIEW.h) * 100}%`,
});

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

  const progress = Math.max(0, active);

  return (
    <div ref={rootRef} className={`year-route ${lit ? 'is-lit' : ''}`}>
      <div className="yrm-stats" aria-label="全年活动数据">
        <div className="yrm-stat">
          <strong className="pixel"><CountUp value={1000} /><em>+</em></strong>
          <span>人次参与</span>
          <small>四场合计</small>
          <span className="yrm-viz yrm-viz--bars" aria-hidden="true">
            <i style={{ height: '46%' }} /><i style={{ height: '100%' }} /><i style={{ height: '15%' }} /><i style={{ height: '13%' }} />
          </span>
        </div>
        <div className="yrm-stat">
          <strong className="pixel"><CountUp value={3} /></strong>
          <span>座城市</span>
          <small>杭州 · 北京 · 上海</small>
          <span className="yrm-viz yrm-viz--cities" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <div className="yrm-stat">
          <strong className="pixel"><CountUp value={4} /></strong>
          <span>场活动</span>
          <small>从台风天到年末</small>
          <span className="yrm-viz yrm-viz--events" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
        <div className="yrm-stat">
          <strong className="pixel"><CountUp value={106} /></strong>
          <span>篇散场帖子</span>
          <small>北京场笔记</small>
          <span className="yrm-viz yrm-viz--posts" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => <i key={i} className={i % 4 === 1 ? 'is-lit' : ''} />)}
          </span>
        </div>
      </div>

      <div className="yrm-map">
        <div className="yrm-map-glow" aria-hidden="true" />
        <svg viewBox={`${MAP_VIEW.x} ${MAP_VIEW.y} ${MAP_VIEW.w} ${MAP_VIEW.h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="2026 年 AI 绝活大会华东足迹局部地图：杭州、北京、上海，点击城市直达回顾">
          <g className="yrm-dots" aria-hidden="true">
            {LOCAL_DOTS.map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="2.0" height="2.0" />
            ))}
          </g>
          <path id="yrm-route-path" className="yrm-route" d={ROUTE} pathLength={1} />
          <path className="yrm-route yrm-route--return" d={RETURN_ROUTE} pathLength={1} />
          <circle className="yrm-comet" r="5.5">
            <animateMotion dur="3.8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </circle>
          <circle className="yrm-comet yrm-comet--late" r="3.5">
            <animateMotion dur="3.8s" begin="1.5s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </circle>
          <g className="yrm-plane" aria-hidden="true">
            <g transform="scale(0.42)">
              <path d="M 18 0 L 2 -3 L -2 -12 L -6 -12 L -4 -2 L -14 -2 L -17 -7 L -20 -7 L -18 0 L -20 7 L -17 7 L -14 2 L -4 2 L -6 12 L -2 12 L 2 3 Z" />
            </g>
            <animateMotion dur="8s" begin="-1.8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#yrm-route-path" />
            </animateMotion>
          </g>
          <g className="yrm-plane yrm-plane--late" aria-hidden="true">
            <g transform="scale(0.34)">
              <path d="M 18 0 L 2 -3 L -2 -12 L -6 -12 L -4 -2 L -14 -2 L -17 -7 L -20 -7 L -18 0 L -20 7 L -17 7 L -14 2 L -4 2 L -6 12 L -2 12 L 2 3 Z" />
            </g>
            <animateMotion dur="9.5s" begin="-5.4s" repeatCount="indefinite" rotate="auto">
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
              {Array.from({ length: 10 }, (_, n) => (
                <i key={n} style={{ '--a': `${n * 36}deg`, '--i': n } as CSSProperties} />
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
        <p className="yrm-kicker pixel">三城四场 · 每一站都算数</p>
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
                  <span className="yrm-stop-big">
                    <b className="pixel"><CountUp value={s.num} />{s.id === 'sh2' ? '+' : ''}</b>
                    <span>{s.unit}</span>
                  </span>
                  <span className="yrm-stop-meter" aria-hidden="true">
                    <i style={{ width: `${Math.max(5, Math.min(100, (s.num / 628) * 100))}%` }} />
                  </span>
                  <span className="yrm-stop-note">{s.note}</span>
                  <span className="yrm-stop-chips">
                    {s.chips.map((chip) => <span key={chip}>{chip}</span>)}
                  </span>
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
