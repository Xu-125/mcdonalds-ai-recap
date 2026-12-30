import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const TITLES: Record<string, string> = {
  p1: '一织到底', p2: '豆姐星球 · 冬日奇遇', p3: '偷啃羊毛', p4: '谁是卧底 · 找羊版', p5: '咩有加班',
  p6: '豆包工作羊跳一跳', p7: '凭空画，剪出羊', p8: '羊村高考', p9: '懒天', p10: '懒羊羊 × 涮羊肉', p11: '四号牌小队',
};

type Rect = [number, number, number, number, string];

const C = {
  wine: '#2d0d13', blue: '#24366e', blueDark: '#17234a', gold: '#f6c453', goldDeep: '#d48a24', cream: '#fff1d6',
  red: '#d9233c', redDeep: '#9f1024', pink: '#ffb3b8', white: '#fff8ea', dark: '#1d1012', wool: '#fff4dc', woolShade: '#e8cfa8', face: '#e8b58b',
};

function sheepRects(ox: number, oy: number, s: number): Rect[] {
  const map: Record<string, string> = { w: C.wool, s: C.woolShade, f: C.face, k: C.dark, p: C.pink, l: C.dark };
  const rows = [
    '....wwwwww....', '..wwwwwwwwww..', '.wwwwwwwwwwww.', 'wwwwffffffwwww', 'wwwfkffffkffww',
    'wwffpffpfffwww', 'wwwwffffffwwww', '.wwwwwwwwwwww.', '..wwwlwwlwww..', '...ll...ll....',
  ];
  const out: Rect[] = [];
  rows.forEach((row, y) => {
    row.padEnd(14, '.').split('').forEach((ch, x) => {
      const col = map[ch];
      if (col) out.push([ox + x * s, oy + y * s, s, s, col]);
    });
  });
  return out;
}

function circleRects(cx: number, cy: number, r: number, s: number, col: string, shade: string): Rect[] {
  const out: Rect[] = [];
  for (let y = -r; y <= r; y += 1) {
    for (let x = -r; x <= r; x += 1) {
      const d = Math.hypot(x, y);
      if (d <= r + 0.2) out.push([cx + x * s, cy + y * s, s, s, x + y > r * 0.55 ? shade : col]);
    }
  }
  return out;
}

function sceneRects(kind: string): Rect[] {
  const out: Rect[] = [];
  // sparkle helper
  const star = (x: number, y: number, col = C.gold) => {
    out.push([x, y - 4, 4, 12, col], [x - 4, y, 12, 4, col]);
  };
  if (kind === 'p2') {
    out.push(...circleRects(84, 56, 11, 4, C.gold, C.goldDeep));
    for (let x = 28; x < 136; x += 8) out.push([x, 52 + Math.round(Math.sin((x - 28) / 20) * 8), 8, 4, C.cream]);
    out.push(...sheepRects(56, 14, 3));
    star(24, 20); star(136, 22); star(128, 78, C.white);
    out.push([20, 64, 6, 6, C.cream], [24, 60, 4, 4, C.gold]);
  } else if (kind === 'p3') {
    out.push(...sheepRects(26, 26, 5));
    out.push(...circleRects(122, 34, 6, 4, C.gold, C.goldDeep));
    out.push([120, 26, 4, 16, C.wine], [116, 26, 12, 4, C.wine]);
    out.push(...circleRects(130, 72, 5, 4, C.gold, C.goldDeep));
    star(22, 18); star(132, 12);
  } else if (kind === 'p8') {
    // open book + graduation cap sheep
    out.push([38, 44, 84, 40, C.cream], [38, 44, 40, 4, C.white], [42, 52, 30, 3, C.red], [42, 60, 26, 3, C.goldDeep], [88, 52, 28, 3, C.red], [88, 60, 24, 3, C.goldDeep], [78, 46, 4, 38, C.goldDeep]);
    out.push(...sheepRects(48, 4, 4));
    out.push([44, 4, 68, 6, C.dark], [62, 0, 32, 4, C.dark], [106, 8, 4, 12, C.gold]);
    star(126, 24, C.red);
  } else if (kind === 'p9') {
    // skyline + flying caped sheep
    const heights = [24, 38, 18, 46, 30, 54, 26, 40, 20, 48, 32, 22, 42, 28, 36, 20];
    heights.forEach((hh, i) => {
      out.push([i * 10, 100 - hh, 10, hh, i % 2 ? C.blueDark : C.wine]);
      if (i % 2 === 0) out.push([i * 10 + 3, 100 - hh + 6, 4, 6, C.gold]);
    });
    out.push([30, 34, 42, 16, C.red], [24, 44, 44, 14, C.redDeep], [44, 28, 46, 10, C.red]);
    out.push(...sheepRects(68, 12, 4));
    out.push([122, 12, 6, 22, C.gold], [114, 32, 14, 6, C.gold], [110, 36, 8, 18, C.gold]);
    star(28, 16);
  } else if (kind === 'p10') {
    // hotpot + steam + phone
    out.push(...circleRects(64, 64, 13, 4, C.red, C.redDeep));
    out.push([20, 58, 88, 12, C.gold], [30, 52, 68, 6, C.goldDeep], [12, 56, 10, 10, C.gold], [108, 56, 10, 10, C.gold]);
    out.push([50, 12, 6, 6, C.cream], [46, 20, 6, 6, C.cream], [50, 28, 6, 8, C.cream], [74, 16, 6, 6, C.cream], [78, 24, 6, 6, C.cream], [72, 32, 6, 6, C.cream]);
    out.push([110, 26, 30, 52, C.dark], [112, 28, 26, 44, C.cream], [116, 36, 18, 4, C.red], [116, 44, 14, 4, C.blue], [116, 52, 16, 4, C.goldDeep]);
    star(24, 22);
  } else {
    // pixel card 4
    out.push([52, 10, 58, 80, C.goldDeep], [56, 6, 58, 80, C.cream]);
    const four = ['11.1', '11.1', '11.1', '1111', '..1.', '..1.', '..1.'];
    four.forEach((row, y) => row.split('').forEach((c, x) => { if (c === '1') out.push([76 + x * 6, 24 + y * 6, 6, 6, C.red]); }));
    out.push([62, 14, 6, 6, C.red], [100, 72, 6, 6, C.red]);
    star(30, 28); star(130, 62, C.red); star(32, 76, C.cream);
  }
  return out;
}

function PixelArtwork({ kind }: { kind: string }) {
  const rects = sceneRects(kind);
  return (
    <svg className="pixel-art" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="160" height="100" fill={kind === 'p9' || kind === 'p2' ? C.blueDark : C.wine} />
      <path d="M0 0h160v6H0zM0 94h160v6H0z" fill={C.red} />
      {rects.map(([x, y, w, h, fill], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />)}
    </svg>
  );
}

export default function AwardCarousel({ projects, onOpenImage }: { projects: ProjectItem[]; onOpenImage: (src: string) => void }) {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ down: false, startX: 0, lastX: 0, moved: 0 });
  const n = projects.length;
  const current = projects[active];

  const step = (dir: number) => setActive((prev) => (prev + dir + n) % n);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  return (
    <div className="award-carousel">
      <div
        ref={stageRef}
        className="cf-stage"
        tabIndex={0}
        role="group"
        aria-label="获奖作品 3D 轮转台，可左右滑动或按方向键切换"
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('a, button')) return;
          dragRef.current = { down: true, startX: e.clientX, lastX: e.clientX, moved: 0 };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d.down) return;
          const dx = e.clientX - d.lastX;
          d.moved += Math.abs(dx);
          d.lastX = e.clientX;
          const px = (stageRef.current ? parseFloat(stageRef.current.style.getPropertyValue('--drag-x')) || 0 : 0) + dx;
          stageRef.current?.style.setProperty('--drag-x', `${px}px`);
        }}
        onPointerUp={() => {
          const d = dragRef.current;
          if (!d.down) return;
          d.down = false;
          const px = stageRef.current ? parseFloat(stageRef.current.style.getPropertyValue('--drag-x')) || 0 : 0;
          const steps = Math.round(-px / 150);
          if (steps !== 0) setActive((prev) => (((prev + steps) % n) + n) % n);
          stageRef.current?.style.setProperty('--drag-x', '0px');
        }}
        onPointerCancel={() => {
          dragRef.current.down = false;
          stageRef.current?.style.setProperty('--drag-x', '0px');
        }}
      >
        {projects.map((p, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const isCurrent = off === 0;
          const style = {
            '--off': off,
            '--abs': abs,
            zIndex: 30 - abs,
            opacity: abs > 3 ? 0 : 1 - abs * 0.18,
            pointerEvents: abs > 3 ? 'none' : 'auto',
          } as CSSProperties;
          return (
            <div key={p.id} className={`cf-slide ${isCurrent ? 'is-current' : ''}`} style={style}>
              <button
                type="button"
                className="cf-card"
                onClick={() => {
                  if (!isCurrent) setActive(i);
                  else if (p.image) onOpenImage(p.image);
                  else step(1);
                }}
                aria-label={isCurrent ? `查看当前作品：${TITLES[p.id] || p.title}` : `转到作品：${TITLES[p.id] || p.title}`}
                tabIndex={isCurrent || abs <= 1 ? 0 : -1}
              >
                {p.image ? (
                  <img src={media(p.image)} alt={TITLES[p.id] || p.title} draggable={false} />
                ) : (
                  <PixelArtwork kind={p.id} />
                )}
                {!isCurrent && <span className="cf-side-title">{TITLES[p.id] || p.title}</span>}
              </button>
            </div>
          );
        })}
      </div>

      <div className="cf-controls">
        <button type="button" className="cf-nav cf-nav--prev" onClick={() => step(-1)} aria-label="上一个作品"><ArrowLeft size={18} /></button>
        <div className="cf-dots" aria-label="选择作品位置">
          {projects.map((p, i) => (
            <button type="button" key={p.id} className={i === active ? 'is-active' : ''} onClick={() => setActive(i)} aria-label={`第 ${i + 1} 个作品：${TITLES[p.id] || p.title}`} aria-pressed={i === active} />
          ))}
        </div>
        <button type="button" className="cf-nav cf-nav--next" onClick={() => step(1)} aria-label="下一个作品"><ArrowRight size={18} /></button>
      </div>

      <div className="cf-caption" aria-live="polite">
        <p className="cf-award">{current.tier !== 'onsite' ? `${current.tierLabel.split(' · ')[0]} · ${current.votes}` : `${current.tierLabel}${current.votes && !current.votes.includes('未') ? ` · ${current.votes}` : ''}`}</p>
        <h3 className="pixel">{TITLES[current.id] || current.title}</h3>
        <p className="cf-desc">{current.shortDesc}</p>
        <p className="cf-team">{current.members}</p>
        <div className="cf-links">
          {current.demoUrl && <a className="pixel-link" href={current.demoUrl} target="_blank" rel="noreferrer">在线试玩 <ArrowUpRight size={15} /></a>}
          {current.repoUrl && <a className="pixel-link" href={current.repoUrl} target="_blank" rel="noreferrer">源码 <ArrowUpRight size={15} /></a>}
          {!current.demoUrl && current.id === 'p11' && <a className="pixel-link" href="https://github.com/siuserxiaowei/doubao-mcd-1228/issues" target="_blank" rel="noreferrer">补充链接 <ArrowUpRight size={15} /></a>}
        </div>
      </div>
    </div>
  );
}
