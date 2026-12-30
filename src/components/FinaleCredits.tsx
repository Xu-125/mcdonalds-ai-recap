import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const DURATION = 62;
const END_POS = 0.58;
const FAST_TIME = 0.05;
const FAST_Y = 0.34;

const ALBUM = {
  hangzhou: 'https://m.alltuu.com/album/a435ad1120fe1198f3f93c400eba08f3/?menu=live',
  beijing: 'https://m.alltuu.com/album/3fb397402a1fa032a76f2e60edc5eb6d/?from=qrCode&menu=live',
  shanghai0801: 'https://m.alltuu.com/album/49fb690df84619e54a4a84d15081246b/?from=qrCode&menu=live',
  shanghai1228: 'https://m.alltuu.com/album/9fd2d35baaebb64affd5345c80ef92b9/?from=qrCode&menu=live',
};

type Chapter = {
  date: string;
  city: string;
  title: string;
  meta: string;
  album: string;
  layout: 'strip' | 'quad';
  photos: { src: string; caption: string }[];
};

const CHAPTERS: Chapter[] = [
  {
    date: '07.12',
    city: '杭州',
    title: '台风天，297 个人赶来',
    meta: '60 位现场加入 · 24 组一起共创',
    album: ALBUM.hangzhou,
    layout: 'strip',
    photos: [
      { src: 'flash-hz-group.webp', caption: '杭州场全员合影' },
      { src: 'flash-hz-tables.webp', caption: '297 个人坐满会场' },
      { src: 'flash-hz-friends.webp', caption: '新朋友，也是老朋友' },
    ],
  },
  {
    date: '07.25',
    city: '北京',
    title: '1095 人报名，628 人到场',
    meta: '52 张桌 · 90 分钟 · 44 件作品',
    album: ALBUM.beijing,
    layout: 'strip',
    photos: [
      { src: 'flash-bj-wide.webp', caption: '628 个人，坐满会场' },
      { src: 'flash-bj-cheer.webp', caption: '举手的瞬间' },
      { src: 'flash-bj-family.webp', caption: '北京场全家福' },
    ],
  },
  {
    date: '08.01',
    city: '上海',
    title: '50 个人，关起门聊了一个下午',
    meta: '4 个主题 · 5 个小时 · 500+ 张照片',
    album: ALBUM.shanghai0801,
    layout: 'strip',
    photos: [
      { src: 'flash-sh0801-hall.webp', caption: '50 个人，关起门来聊' },
      { src: 'flash-sh0801-roundtable.webp', caption: '4 个主题，聊了 5 个小时' },
      { src: 'flash-sh0801-talk.webp', caption: '聊到忘了时间' },
    ],
  },
  {
    date: '12.28',
    city: '上海',
    title: '40 多位 Builder，把下午过成了节日',
    meta: '6 小时妙记 · 100 分钟开造 · 11 组作品',
    album: ALBUM.shanghai1228,
    layout: 'quad',
    photos: [
      { src: 'live_venue_mcd.webp', caption: '13:00 麦当劳二楼，电脑和人都陆续到位' },
      { src: 'live_roundtable_5.webp', caption: '14:50 五位联创，把 AI 聊到「能交付」' },
      { src: 'live_hackathon_pano.webp', caption: '16:40 100 分钟，围着一只羊开造' },
      { src: 'all-clear-group.webp', caption: '20:00 2026 最后一个周一，全员通关' },
    ],
  },
];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export default function FinaleCredits() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; startPos: number; travel: number; vh: number } | null>(null);
  const dragPosRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragPos, setDragPos] = useState(0);
  const [playT, setPlayT] = useState(0);
  const [metrics, setMetrics] = useState<{ vh: number; h: number } | null>(null);

  const posToTime = (pos: number, vh: number, travel: number) => {
    const fastPos = ((1 - FAST_Y) * vh) / travel;
    if (pos <= fastPos) return clamp01((pos / fastPos) * FAST_TIME);
    return clamp01(FAST_TIME + ((pos - fastPos) / (1 - fastPos)) * (1 - FAST_TIME));
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setPlaying(true);
        io.disconnect();
      }
    }, { threshold: 0.28 });
    io.observe(el);
    return () => io.disconnect();
  }, [runKey]);

  const replay = () => {
    dragPosRef.current = 0;
    setDragPos(0);
    setPlayT(0);
    setDragging(false);
    dragRef.current = null;
    setPlaying(false);
    setRunKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setPlaying(true));
    });
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement;
    if (target.closest('a, button, .finale-dock')) return;
    if (e.pointerType !== 'mouse' && !target.closest('.cinema-drag-handle')) return;
    const root = rootRef.current;
    const reel = reelRef.current;
    if (!root || !reel) return;

    const vh = root.clientHeight;
    const h = reel.offsetHeight || 1;
    const travel = vh * (1 - END_POS) + h;
    let ty = vh;
    const currentTransform = window.getComputedStyle(reel).transform;
    if (currentTransform && currentTransform !== 'none') {
      try {
        ty = new DOMMatrixReadOnly(currentTransform).m42;
      } catch {
        ty = vh;
      }
    }
    const startPos = clamp01((vh - ty) / travel);
    dragRef.current = { startY: e.clientY, startPos, travel, vh };
    dragPosRef.current = startPos;
    setMetrics({ vh, h });
    setDragPos(startPos);
    setPlayT(posToTime(startPos, vh, travel));
    setDragging(true);
    setPlaying(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    e.preventDefault();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const next = clamp01(drag.startPos - (e.clientY - drag.startY) / drag.travel);
    dragPosRef.current = next;
    setDragPos(next);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setPlayT(posToTime(dragPosRef.current, drag.vh, drag.travel));
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const reelStyle: CSSProperties = dragging && metrics
    ? {
        transform: `translate(-50%, ${metrics.vh - (metrics.vh * (1 - END_POS) + metrics.h) * dragPos}px)`,
        animation: 'none',
      }
    : { animationDelay: `-${playT * DURATION}s` };

  return (
    <div
      ref={rootRef}
      className={`cinema ${playing ? 'is-playing' : ''} ${dragging ? 'is-dragging' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="cinema-spotlight" aria-hidden="true" />
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="cinema-intro">
        <p className="cr-eyebrow pixel">2026 → 2027 · AI 绝活大会 2026 片尾</p>
        <h2 className="pixel">请别走开，和我们一起看看<br /><span>这一年，我们走过了哪些路。</span></h2>
      </div>
      <div className="cinema-window">
        <div ref={reelRef} className="cinema-reel" key={runKey} style={reelStyle}>
          {CHAPTERS.map((c) => (
            <div className="cr-block cr-chapter" key={`${c.date}-${c.city}`}>
              <div className="cr-chapter-head">
                <p className="cr-chapter-date pixel">{c.date} · {c.city}</p>
                <h3 className="pixel">{c.title}</h3>
                <p className="cr-chapter-meta">{c.meta}</p>
                <a className="cr-album pixel" href={c.album} target="_blank" rel="noreferrer">云相册 ↗</a>
              </div>
              <div className={`cr-strip ${c.layout === 'quad' ? 'cr-strip--quad' : ''}`}>
                {c.photos.map((p) => (
                  <figure className="cr-shot" key={p.src}>
                    <img src={media(p.src)} alt={p.caption} />
                    <figcaption>{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}

          <figure className="cr-memory cr-memory--mascot">
            <video className="cr-memory-video" src={media('doubao-mascot.mp4')} poster={media('mascot-poster.webp')} autoPlay muted loop playsInline preload="metadata" />
            <figcaption>
              <span className="pixel">豆姐</span>
              <p>辛苦一年，加个鸡腿</p>
            </figcaption>
          </figure>

          <span className="cr-rule" aria-hidden="true" />

          <div className="cr-block cr-story">
            <p>这一年，我们见过 628 个人带着电脑坐满会场，<br />也见过 297 个人在台风天赶来；</p>
            <p>在上海，50 个人关起门聊了 5 个小时。</p>
            <p>到了年末，又有 40 多位朋友聚到一起，<br />聊得投入，也做出了新的东西。</p>
          </div>

          <div className="cr-block cr-thanks">
            <p className="pixel">辛苦一年，给自己加个鸡腿。</p>
            <p>希望这一年，你收获了自己的新绝活，<br />也认识了更多能一起接着造的朋友。</p>
          </div>

          <div className="cr-block cr-final">
            <p className="pixel cr-2027">2027，AI 绝活大会继续陪伴。</p>
          </div>

          <div className="cr-roll">
            <p><span>豆包工作</span> × <span>AI 绝活大会</span></p>
            <p>全程由豆包工作提供创作支持</p>
            <p>现场影像 · 来自 2026 四场现场的你</p>
            <p>BGM · 《这年绝活同行》</p>
            <p className="cr-fin pixel">— 完 —</p>
          </div>
        </div>
      </div>
      <div className="cinema-drag-handle pixel" role="button" aria-label="按住拖动片尾字幕">
        <span className="cinema-drag-icon" aria-hidden="true">↕</span>
        {dragging ? '松手继续自动滚动' : '按住拖动查看'}
      </div>
      <button type="button" className="cinema-replay pixel" onClick={replay} aria-label="重播片尾字幕">重播片尾 ↺</button>
    </div>
  );
}
