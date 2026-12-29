import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { ALBUMS, PHOTOS, TIMELINE_GROUPS } from '../data/recap';
import type { PhotoGroup, PhotoItem } from '../data/recap';


const PIXEL_PRAISE_ROWS: { dur: number; items: string[] }[] = [
  {
    dur: 54,
    items: [
      '豆包工作相当于这家公司的大总管',
      'AI 时代的数据资产沉淀',
      '手机发指令，剪视频、跑调研',
      '联动剪映出片 → 直存飞书',
      '再由豆包工作自动承接后续动作',
      '半小时出首版',
      '57 件反诈 AIGC 作品',
      'Seedance 热血二创动画',
    ],
  },
  {
    dur: 62,
    items: [
      '直接发给她就可以兑换',
      '如此之智慧的豆包工作',
      '一段提示词一次成片',
      '活动办得好 hhh',
      '真的很专业，氛围很好',
      '请毕导太有眼光了',
      '放开吃，随便造！',
      '辛苦一年，加个鸡腿',
    ],
  },
  {
    dur: 72,
    items: [
      '全员用豆包工作产出 57 件反诈 AIGC 作品',
      '用豆包工作 Seedance 生成热血二创动画',
      '居然直接发给她就可以兑换诶，如此之智慧的豆包工作',
      '用豆包工作一段提示词一次成片',
      '你们的活动办得好 hhh',
      '辛苦了！真的很专业氛围很好',
      '请毕导真的太有眼光了！',
      '豆包工作，让 AI 帮你干活',
    ],
  },
  {
    dur: 84,
    items: [
      '飞书加豆包工作，归为一个词就是 AI 时代的数据资产沉淀',
      'AI 新时代，我们用豆包工作',
      '从写文档到搭应用，搞定每份任务',
      '围着一只羊，现场举鸡腿投票',
      '50 位 Builder 现场开造',
      '5 位嘉宾圆桌，4 组开放麦',
      '把点子做成作品，再把作品投出鸡腿',
      '给辛苦一年的自己加个鸡腿',
    ],
  },
];


const PIXEL_PRAISE_FOREGROUND: { dur: number; items: string[] }[] = [
  {
    dur: 44,
    items: [
      '豆包工作是大总管',
      'AI 时代的数据资产沉淀',
      '剪视频、跑调研',
      '半小时出首版',
      '57 件反诈 AIGC 作品',
      'Seedance 热血二创动画',
      '直接发给她就可以兑换',
      '一段提示词一次成片',
    ],
  },
  {
    dur: 50,
    items: [
      '如此之智慧的豆包工作',
      '活动办得好 hhh',
      '真的很专业，氛围很好',
      '请毕导太有眼光了',
      '放开吃，随便造！',
      '辛苦一年，加个鸡腿',
      'AI 新时代，我们用豆包工作',
      '围着一只羊，现场举鸡腿投票',
    ],
  },
];

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const META = new Map(PHOTOS.map((p) => [p.src, p]));
const ALL_GROUP: PhotoGroup = TIMELINE_GROUPS.find((g) => g.id === 'all') || TIMELINE_GROUPS[0];
const CHAPTERS: PhotoGroup[] = TIMELINE_GROUPS.filter((g) => g.id !== 'all');
const STOPS: PhotoGroup[] = [ALL_GROUP, ...CHAPTERS];
const TOTAL_PHOTOS = ALL_GROUP.photos.length;

const stopFrac = (index: number) => (STOPS.length > 1 ? index / (STOPS.length - 1) : 0);
const stopName = (g: PhotoGroup) => (g.id === 'all' ? `全部 ${TOTAL_PHOTOS} 张` : `${g.time} · ${g.label}`);

function toItems(group: PhotoGroup): PhotoItem[] {
  return group.photos.map((src) => {
    const meta = META.get(src);
    return {
      src,
      title: meta?.title || group.label,
      tag: meta?.tag || group.time,
      category: meta?.category ?? '现场',
      caption: meta?.caption || '',
    };
  });
}

const MICRO_TICKS = Array.from({ length: TOTAL_PHOTOS }, (_, i) => (TOTAL_PHOTOS > 1 ? i / (TOTAL_PHOTOS - 1) : 0));

export default function PhotoTimeline({ onOpen }: { onOpen: (items: PhotoItem[], index: number) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrubInnerRef = useRef<HTMLDivElement>(null);
  const scrubbingRef = useRef(false);

  const [activeId, setActiveId] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [lit, setLit] = useState(false);
  const [scrub, setScrub] = useState<{ frac: number; idx: number } | null>(null);

  const activeIndex = Math.max(0, STOPS.findIndex((s) => s.id === activeId));
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const group = STOPS.find((g) => g.id === activeId) || STOPS[0];
  const limit = group.id === 'all' && !expanded ? 14 : group.photos.length;
  const visibleSrcs = group.photos.slice(0, limit);
  const items = useMemo(() => toItems(group), [group]);

  // opening reveal: fires once when the section scrolls into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLit(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setLit(true);
        io.disconnect();
      }
    }, { threshold: 0.16 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const selectStop = (index: number) => {
    const next = STOPS[Math.max(0, Math.min(STOPS.length - 1, index))];
    if (!next) return;
    setActiveId(next.id);
    setExpanded(next.id !== 'all');
  };

  const fracFromX = (clientX: number) => {
    const el = scrubInnerRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
  };

  const applyScrub = (clientX: number) => {
    const frac = fracFromX(clientX);
    const idx = Math.round(frac * (STOPS.length - 1));
    setScrub({ frac, idx });
    if (STOPS[idx].id !== activeIdRef.current) selectStop(idx);
  };

  const endScrub = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    setScrub(null);
  };

  const onScrubDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    scrubbingRef.current = true;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    applyScrub(e.clientX);
  };
  const onScrubMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    applyScrub(e.clientX);
  };
  const onScrubKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); selectStop(activeIndexRef.current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); selectStop(activeIndexRef.current - 1); }
    else if (e.key === 'Home') { e.preventDefault(); selectStop(0); }
    else if (e.key === 'End') { e.preventDefault(); selectStop(STOPS.length - 1); }
  };

  const displayIdx = scrub ? scrub.idx : activeIndex;
  const thumbFrac = scrub ? scrub.frac : stopFrac(activeIndex);

  return (
    <div ref={rootRef} className={`photo-timeline ${lit ? 'is-lit' : ''}`}>
      <div className="time-rail" role="group" aria-label="按时间选择现场照片">
        <span className="tl-beam" aria-hidden="true" />
        <div className="time-rail-line" aria-hidden="true" />
        {TIMELINE_GROUPS.map((g, i) => {
          const selected = g.id === activeId;
          return (
            <button
              type="button"
              key={g.id}
              className={`time-stop pixel ${selected ? 'is-active' : ''}`}
              style={{ '--i': i } as CSSProperties}
              onClick={() => { selectStop(STOPS.findIndex((s) => s.id === g.id)); }}
              aria-pressed={selected}
            >
              <span className="time-stop-dot" aria-hidden="true" />
              <span className="time-stop-time">{g.time}</span>
              <span className="time-stop-label">{g.label}</span>
            </button>
          );
        })}
      </div>

      <div className="cloud-album-field">
        <div className="album-pixel-sky" aria-hidden="true">
          {Array.from({ length: 10 }, (_, ri) => {
            const row = PIXEL_PRAISE_ROWS[ri % PIXEL_PRAISE_ROWS.length];
            return (
              <div
                className={`aps-row aps-row--${(ri % 4) + 1} ${ri % 2 === 1 ? 'is-reverse' : ''}`}
                key={ri}
              >
                <div className="aps-track" style={{ animationDuration: `${row.dur + ri * 2}s` }}>
                  {[0, 1].map((copy) => (
                    <div className="aps-group" key={copy}>
                      {row.items.map((text, ti) => (
                        <span className="aps-item" key={ti}>
                          <span>{text}</span>
                          <i className="aps-px" />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="album-cloud-shapes" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>
        <div className="agenda-albums">
          <span className="agenda-albums-note pixel">更多现场照片实时更新</span>
          {ALBUMS.map((a) => (
            <a key={a.id} className="agenda-album-link" href={a.url} target="_blank" rel="noreferrer">
              {a.label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <div className="album-pixel-foreground" aria-hidden="true">
          {PIXEL_PRAISE_FOREGROUND.map((row, ri) => (
            <div className={`apf-row ${ri === 1 ? 'is-reverse' : ''}`} key={ri}>
              <div className="apf-track" style={{ animationDuration: `${row.dur}s` }}>
                {[0, 1].map((copy) => (
                  <div className="apf-group" key={copy}>
                    {row.items.map((text, ti) => (
                      <span className="apf-item" key={ti}>
                        <span>{text}</span>
                        <i className="aps-px" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

            <div className="tl-scrub-wrap">
        <div
          className="tl-scrubber"
          role="slider"
          tabIndex={0}
          aria-label="拖动时间轴切换时段"
          aria-valuemin={1}
          aria-valuemax={STOPS.length}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={stopName(STOPS[activeIndex])}
          onPointerDown={onScrubDown}
          onPointerMove={onScrubMove}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onKeyDown={onScrubKey}
        >
          <div className="tl-scrub-inner" ref={scrubInnerRef}>
            <span className="tl-scrub-line" aria-hidden="true" />
            <span className="tl-scrub-progress" style={{ width: `${thumbFrac * 100}%` }} aria-hidden="true" />
            {MICRO_TICKS.map((f, i) => (
              <i key={i} className="tl-micro-tick" style={{ left: `${f * 100}%` }} aria-hidden="true" />
            ))}
            {STOPS.map((s, i) => (
              <i
                key={s.id}
                className={`tl-scrub-tick ${i === activeIndex ? 'is-active' : ''}`}
                style={{ left: `${stopFrac(i) * 100}%` }}
                aria-hidden="true"
              />
            ))}
            <div
              className={`tl-scrub-thumb ${scrub ? 'is-dragging' : ''}`}
              style={{ left: `${thumbFrac * 100}%` }}
              aria-hidden="true"
            >
              <span className="tl-scrub-pill pixel">{stopName(STOPS[displayIdx])}</span>
              <i className="tl-scrub-knob" />
            </div>
          </div>
          <div className="tl-scrub-labels" aria-hidden="true">
            {STOPS.map((s, i) => (
              <span
                key={s.id}
                className={`pixel ${i === activeIndex ? 'is-active' : ''}`}
                style={{ left: `${stopFrac(i) * 100}%` }}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="photo-masonry" key={activeId}>
        {visibleSrcs.map((src, i) => (
          <button
            type="button"
            className="masonry-photo"
            key={src}
            style={{ '--delay': `${Math.min(i * 34, 420)}ms` } as CSSProperties}
            onClick={() => onOpen(items, i)}
            aria-label={`放大查看 ${group.time} 现场照片`}
          >
            <img src={media(src)} alt={`${group.label}现场照片`} loading="lazy" />
          </button>
        ))}
      </div>

      {group.id === 'all' && group.photos.length > 14 && (
        <div className="timeline-more">
          <button type="button" className="pixel-more-btn pixel" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? <>收起照片 <ArrowUp size={15} /></> : <>下滑展开全部照片 <ArrowDown size={15} /></>}
          </button>
        </div>
      )}
      </div>
    </div>
  );
}
