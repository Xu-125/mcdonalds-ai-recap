import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { LINKS, PROJECTS, SKILLS } from './data/recap';
import type { PhotoItem } from './data/recap';
import { AWARD_PHOTOS, GALAXY_PEOPLE } from './data/galaxy';
import PixelSky from './components/PixelSky';
import GlobalFireworks from './components/GlobalFireworks';
import NeonCity from './components/NeonCity';
import YearRouteMap from './components/YearRouteMap';
import PraiseDanmaku from './components/PraiseDanmaku';
import PeopleGalaxy from './components/PeopleGalaxy';
import PhotoTimeline from './components/PhotoTimeline';
import AwardCarousel from './components/AwardCarousel';
import CountUp from './components/CountUp';
import PixelBurst from './components/PixelBurst';
import TalksVisual from './components/TalksVisual';
import FloatingDrumsticks from './components/FloatingDrumsticks';
import VoteChart from './components/VoteChart';
import StatsBoard from './components/StatsBoard';
import FinaleCredits from './components/FinaleCredits';
import './App.css';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const NAV_ITEMS = [
  { id: 'day', label: '现场' },
  { id: 'voices', label: '同桌' },
  { id: 'works', label: '作品' },
  { id: 'tools', label: '工具' },
];

const SKILL_CHIPS: Record<string, string> = {
  S02: 'gzh-design',
  S03: 'cangjie · 仓颉',
  S04: 'z-skills',
  S05: 'esther-design',
  S06: 'hotspots',
  S07: 'xiangruiai',
  S08: 'publish-check',
  S09: 'xhs-cover',
  S10: 'linyuebanzi',
  S11: 'hyperframes',
  S12: 'canghe-skills',
  S13: 'BB-Video',
};

const WORK_PROJECTS = PROJECTS.filter((p) => p.id !== 'p11');

function JointLogo() {
  return (
    <span className="joint-logo">
      <img className="joint-icon" src={media('joint-doubao-icon.png')} alt="" width={36} height={36} />
      <span className="joint-name">豆包工作</span>
      <span className="joint-sep" aria-hidden="true" />
      <img className="joint-badge" src={media('joint-badge.png')} alt="AI 绝活大会" />
    </span>
  );
}

function PixelDivider() {
  const items = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
    w: i % 6 === 0 ? 8 : 4,
    o: i % 6 === 0 ? 0.85 : 0.32,
  })), []);
  return (
    <div className="pixel-divider" aria-hidden="true">
      {items.map((it, i) => (
        <i key={i} style={{ width: it.w, height: it.w, opacity: it.o }} />
      ))}
    </div>
  );
}

function Lightbox({ items, index, onClose, onIndex }: { items: PhotoItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const indexRef = useRef(index);
  useEffect(() => { indexRef.current = index; }, [index]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((indexRef.current + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((indexRef.current - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [items.length, onClose, onIndex]);

  const item = items[index];
  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox" role="dialog" aria-modal="true" aria-label="照片预览" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label="关闭"><X size={24} /></button>
        <button type="button" className="lb-arrow lb-prev" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="上一张"><ChevronLeft size={28} /></button>
        <img src={media(item.src)} alt={item.title} />
        <button type="button" className="lb-arrow lb-next" onClick={() => onIndex((index + 1) % items.length)} aria-label="下一张"><ChevronRight size={28} /></button>
        <span className="lb-count pixel">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

const AWARD_LIGHTBOX_ITEMS: PhotoItem[] = AWARD_PHOTOS.map((a) => ({
  src: a.src,
  title: `${a.label} ${a.detail}`,
  tag: a.label,
  category: '颁奖',
  caption: a.detail,
}));

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: PhotoItem[]; index: number } | null>(null);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [bgmState, setBgmState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [bgmSrc, setBgmSrc] = useState('juehuo-bgm-v2.m4a');
  const bgmRef = useRef<HTMLAudioElement>(null);
  const bgmWantedRef = useRef(false);
  const bgmFallbackRef = useRef(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const finaleVideoRef = useRef<HTMLVideoElement>(null);
  const filmVideoRef = useRef<HTMLVideoElement>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightbox = useCallback((i: number) => setLightbox((prev) => (prev ? { ...prev, index: i } : null)), []);

  const switchBgmFallback = () => {
    if (bgmFallbackRef.current) return false;
    bgmFallbackRef.current = true;
    setBgmSrc('juehuo-bgm-v2.mp3');
    setBgmState('loading');
    return true;
  };

  const toggleBgm = () => {
    const audio = bgmRef.current;
    if (!audio) return;
    if (audio.paused) {
      bgmWantedRef.current = true;
      setBgmState('loading');
      audio.play()
        .then(() => setBgmState('ready'))
        .catch((err: DOMException | Error) => {
          if (err.name === 'NotAllowedError') {
            bgmWantedRef.current = false;
            setBgmState('idle');
            return;
          }
          if (switchBgmFallback()) return;
          setBgmState('error');
        });
    } else {
      bgmWantedRef.current = false;
      audio.pause();
      setBgmState('ready');
    }
  };

  const onBgmError = () => {
    if (switchBgmFallback()) return;
    setBgmState('error');
  };

  useEffect(() => {
    const audio = bgmRef.current;
    if (!audio || !bgmFallbackRef.current) return;
    audio.load();
    if (bgmWantedRef.current) {
      audio.play()
        .then(() => setBgmState('ready'))
        .catch(() => setBgmState('error'));
    }
  }, [bgmSrc]);

  const bgmLoading = bgmState === 'loading' && !bgmPlaying;
  const bgmError = bgmState === 'error';
  const bgmKicker = bgmPlaying ? '正在播放 · 点击暂停' : bgmLoading ? '正在加载音乐…' : bgmError ? '音乐加载遇到问题' : 'AI 绝活大会 · 专属 BGM';
  const bgmTitle = bgmPlaying ? '正在播放《这年绝活同行》' : bgmLoading ? '正在缓冲，马上就好…' : bgmError ? '点击重试播放 BGM' : '点击播放 AI 绝活大会 BGM';
  const bgmAria = bgmPlaying ? '暂停 AI 绝活大会 BGM' : bgmLoading ? '正在加载 AI 绝活大会 BGM' : bgmError ? '重试播放 AI 绝活大会 BGM' : '点击播放 AI 绝活大会 BGM';

  const openSingle = useCallback((src: string) => {
    const item: PhotoItem = { src, title: '作品画面', tag: '', category: 'Demo', caption: '' };
    setLightbox({ items: [item], index: 0 });
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const resetTop = () => {
      if (!window.location.hash) window.scrollTo(0, 0);
    };
    resetTop();
    const timer = window.setTimeout(resetTop, 80);
    const onLoad = () => resetTop();
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) resetTop();
    };
    window.addEventListener('load', onLoad);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', onLoad);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > window.innerHeight * 0.68);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!els.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      els.forEach((el) => el.classList.add('is-up'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-up');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const videos = [heroVideoRef.current, finaleVideoRef.current, filmVideoRef.current].filter((v): v is HTMLVideoElement => Boolean(v));
    if (!videos.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.15 });
    videos.forEach((v) => obs.observe(v));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    // first user gesture unlocks muted video playback even in strict webviews
    const unlock = () => {
      [heroVideoRef.current, finaleVideoRef.current].forEach((v) => {
        if (v && v.paused) v.play().catch(() => {});
      });
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navSolid = scrolled || menuOpen;

  return (
    <>
      <GlobalFireworks />
      <NeonCity />

      <nav className={`nav ${navSolid ? 'nav--solid' : ''}`} aria-label="主导航">
        <div className="nav-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label="豆包工作与 AI 绝活大会">
            <JointLogo />
          </a>
          <div className="nav-links">
            {NAV_ITEMS.map((item) => <a key={item.id} href={`#${item.id}`} className="pixel">{item.label}</a>)}
            <a className="nav-album" href={LINKS.album} target="_blank" rel="noreferrer">相册 <ArrowUpRight size={13} /></a>
          </div>
          <button type="button" className="menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? '关闭菜单' : '打开菜单'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            {NAV_ITEMS.map((item) => <a key={item.id} href={`#${item.id}`} className="pixel" onClick={() => setMenuOpen(false)}>{item.label}</a>)}
            <a href={LINKS.album} target="_blank" rel="noreferrer" className="pixel">相册 ↗</a>
          </div>
        )}
      </nav>

      <main>
        <header className="hero is-in" id="top">
          <div className="hero-halo" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <PixelSky />
          <div className="container hero-inner">
            <div className="hero-words">
              <p className="hero-date pixel">12.28 · 上海</p>
              <h1 className="hero-title">
                <span className="sr-only">辛苦一年，加个鸡腿！</span>
                <img className="huazi-img" src={media('huazi-title-hd.webp')} alt="" />
              </h1>
              <button
                type="button"
                className={`bgm-player ${bgmPlaying ? 'is-playing' : ''} ${bgmLoading ? 'is-loading' : ''} ${bgmError ? 'is-error' : ''}`}
                onClick={toggleBgm}
                aria-label={bgmAria}
                aria-pressed={bgmPlaying}
              >
                <span className="bgm-disc" aria-hidden="true" />
                <span className="bgm-copy">
                  <span className="bgm-kicker pixel">{bgmKicker}</span>
                  <span className="bgm-title">{bgmTitle}</span>
                  <span className="bgm-sub">《这年绝活同行》· 我们为这次大会专门写的一首歌</span>
                </span>
                <span className="bgm-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              </button>
              <audio
                ref={bgmRef}
                src={media(bgmSrc)}
                loop
                preload="auto"
                onPlay={() => { setBgmPlaying(true); setBgmState('ready'); }}
                onPlaying={() => setBgmState('ready')}
                onWaiting={() => { if (bgmWantedRef.current) setBgmState('loading'); }}
                onStalled={() => { if (bgmWantedRef.current) setBgmState('loading'); }}
                onPause={() => setBgmPlaying(false)}
                onEnded={() => setBgmPlaying(false)}
                onError={onBgmError}
              />
              <a className="quiet-down pixel" href="#prologue"><span>活动回顾</span><i aria-hidden="true" /></a>
            </div>
            <div className="mascot-art">
              <video
                ref={heroVideoRef}
                src={media('doubao-mascot.mp4')}
                poster={media('mascot-poster.webp')}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onClick={() => { heroVideoRef.current?.play().catch(() => {}); }}
                aria-label="豆包工作手持鸡腿的动态形象，身后烟花绽放"
              />
            </div>
          </div>
        </header>

        <section className="prologue" id="prologue">
          <div className="container">
            <div className="prologue-head">
              <div className="prologue-brand"><JointLogo /></div>
              <h2 className="prologue-title pixel">这一年，我们走过的路</h2>
            </div>
            <YearRouteMap />
            <div className="prologue-copy">
              <p>2026 年，AI 绝活大会从杭州走到北京、上海。一路上，我们遇见了许多创造者和开发者，也慢慢从初次见面，成了常常惦记彼此的朋友。</p>
              <p>12 月 28 日，40 多位 Builder 又坐到了一起。分享、开放麦、开造、交作业，一个下午从聊想法走到动手做东西。活动散场了，大家还在朋友圈和聊天框里接着聊——<strong>这次回顾，就从散场以后说起。</strong></p>
            </div>
            <a className="prologue-down pixel" href="#afterglow"><span>继续往下看</span><i aria-hidden="true" /></a>
          </div>
        </section>

        <section className="afterglow-story" id="afterglow">
          <FloatingDrumsticks />
          <div className="container">
            <div className="story-head reveal">
              <p className="chapter-eyebrow pixel">01 / 散场以后</p>
              <h2 className="simple-title pixel">还不想散场</h2>
            </div>
            <div className="ag-stage">
              <PixelBurst className="ag-burst" count={14} />
              <div className="ag-messages">
                <article className="ag-msg reveal">
                  <img src={media('avatar-li-xiangrui.webp')} alt="" />
                  <div>
                    <span className="ag-msg-name">李祥瑞</span>
                    <p>辛苦了一年，<em>加个鸡腿</em>吧🍗</p>
                    <small>豆包工作买单 · 吃撑了接着 vibe coding</small>
                  </div>
                </article>
                <article className="ag-msg reveal">
                  <img src={media('avatar-tutu-elle.webp')} alt="" />
                  <div>
                    <span className="ag-msg-name">图图 Elle</span>
                    <p>“<em>如此之智慧</em>的豆包工作”</p>
                    <small>居然直接发给她就可以兑换诶</small>
                  </div>
                </article>
                <article className="ag-msg reveal">
                  <img src={media('avatar-bamboo-v2.webp')} alt="" />
                  <div>
                    <span className="ag-msg-name">AI 竹子说</span>
                    <p>“你们的活动<em>办得好</em> hhh”</p>
                    <small>请毕导真的太有眼光了！</small>
                  </div>
                </article>
              </div>
              <div className="ag-side">
                <p className="ag-line reveal">晚上 7:40，合影拍完，<em>群里的消息还没停。</em></p>
                <p className="ag-chicken-note reveal"><span aria-hidden="true">🍗</span> <b className="pixel">500</b> 个香喷喷的鸡腿，飘过这个下午。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="day" id="day">
          <div className="container">
            <div className="story-head story-head--day reveal">
              <p className="chapter-eyebrow pixel">02 / 12.28 · 上海</p>
              <h2 className="simple-title pixel">那天下午</h2>
            </div>
            <div className="day-highlights">
              <div className="day-hi reveal">
                <span className="day-hi-num pixel">13:00</span>
                <strong>入场</strong>
                <span>带着电脑，陆续坐满二楼</span>
              </div>
              <div className="day-hi reveal">
                <span className="day-hi-num pixel"><CountUp value={40} />+</span>
                <strong>AI Builder</strong>
                <span>带着电脑坐下来</span>
              </div>
              <div className="day-hi day-hi--quote reveal">
                <blockquote>“今天是 2026 年最后一个周一，先给忙了一整年的自己<em>加个鸡腿</em>。”</blockquote>
                <cite>开场 · 现场</cite>
              </div>
            </div>
            <div className="day-stats reveal"><StatsBoard /></div>
            <PhotoTimeline onOpen={(items, index) => setLightbox({ items, index })} />
            <div className="day-film">
              <video ref={filmVideoRef} className="day-film-video" src={media('roundtable-film.mp4')} muted loop playsInline preload="metadata" aria-label="AI 绝活大会圆弧宣传片" />
            </div>
          </div>
        </section>

        <PixelDivider />

        <section className="wine-chapter" id="voices">
          <div className="praise-block">
            <div className="container">
              <p className="chapter-eyebrow pixel">真实原声 · 豆包工作</p>
              <h2 className="simple-title pixel">收到了很多真诚的反馈</h2>
            </div>
            <PraiseDanmaku />
          </div>

          <div className="container">
            <div className="people" aria-labelledby="people-title">
              <p className="chapter-eyebrow pixel">03 / 同桌的人</p>
              <h2 id="people-title" className="people-title pixel">原来他们也来了</h2>
              <p className="story-lede story-lede--center">过去一年，你可能刷到过他们中的很多人：写蓝皮书的、做开源 Skills 的、把 AI 用进公司的，也有第一次见面的新朋友。转一转星球，点开头像，去他们主页看看。</p>
              <PeopleGalaxy people={GALAXY_PEOPLE} />

              <button
                type="button"
                className="group-poster"
                onClick={() => setLightbox({
                  items: [{ src: 'all-clear-banner.webp', title: 'ALL CLEAR! 群像插画', tag: 'ALL CLEAR', category: '现场', caption: '' }],
                  index: 0,
                })}
                aria-label="放大查看 ALL CLEAR 群像插画"
              >
                <img src={media('all-clear-banner.webp')} alt="ALL CLEAR! 豆包工作与 AI 绝活大会群像插画" loading="lazy" />
                <span className="group-poster-tag pixel">ALL CLEAR · 全员通关</span>
              </button>
            </div>
          </div>
        </section>

        <PixelDivider />

        <TalksVisual />

        <section className="works" id="works">
          <div className="container">
            <div className="story-head story-head--works reveal">
              <p className="chapter-eyebrow pixel">05 / 16:40 开造 · 18:30 加鸡腿</p>
              <h2 className="simple-title pixel">围着一只羊</h2>
            </div>
            <div className="hack-strip">
              <div className="hack-step reveal">
                <span className="hack-step-num pixel">16:40</span>
                <strong>发题</strong>
                <span>题目：一只羊</span>
              </div>
              <div className="hack-step reveal">
                <span className="hack-step-num pixel"><CountUp value={100} /></span>
                <strong>分钟</strong>
                <span>自由组队 · 现场开造</span>
              </div>
              <div className="hack-step reveal">
                <span className="hack-step-num pixel">18:30</span>
                <strong>举鸡腿牌</strong>
                <span>11 组 × 3 分钟路演</span>
              </div>
            </div>
            <div className="winner-line reveal">
              <PixelBurst className="winner-burst" count={12} />
              <div className="winner-votes">
                <span className="winner-votes-num"><CountUp value={14} /></span>
                <span className="pixel">票 · 全场最高</span>
              </div>
              <div className="winner-copy">
                <span className="winner-tag pixel">第 10 组 · 最多鸡腿奖</span>
                <h3>《一织到底》</h3>
                <p>3D 羊毛毡店 · 半小时出首版 · 毕导也投了 <strong>1 票</strong></p>
              </div>
            </div>
            <VoteChart />
            <AwardCarousel projects={WORK_PROJECTS} onOpenImage={openSingle} />

            <div className="award-moments" aria-labelledby="award-moments-title">
              <h3 id="award-moments-title" className="award-moments-title pixel">得奖时刻</h3>
              <div className="award-grid">
                {AWARD_PHOTOS.map((a, i) => (
                  <button
                    type="button"
                    key={a.src}
                    className={`award-shot ${i === 0 ? 'award-shot--hero' : ''}`}
                    onClick={() => setLightbox({ items: AWARD_LIGHTBOX_ITEMS, index: i })}
                  >
                    <img src={media(a.src)} alt={a.label} loading="lazy" />
                    <span className="award-shot-caption">
                      <strong className="pixel">{a.label}</strong>
                      <em>{a.detail}</em>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="tools" id="tools">
          <div className="container">
            <div className="tools-compact">
              <div className="tools-head">
                <h2 className="tools-title pixel">书与工具</h2>
                <span className="tools-credit pixel">豆包工作提供创作支持</span>
              </div>
              <a className="bluebook-line" href={LINKS.bluebook} target="_blank" rel="noreferrer">
                <span className="pixel">《豆包工作蓝皮书》</span>
                <span className="pixel">在线阅读 <ArrowUpRight size={14} /></span>
              </a>
              <div className="skill-chips">
                {SKILLS.filter((s) => SKILL_CHIPS[s.id]).map((s) => (
                  <a className="skill-chip pixel" key={s.id} href={s.url} target="_blank" rel="noreferrer">
                    {SKILL_CHIPS[s.id]} <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
              <div className="guide-links">
                <a className="text-link" href={LINKS.guide} target="_blank" rel="noreferrer">参会指南 <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>


      </main>

      <footer className="finale finale--cinema">
        <FinaleCredits />
        <div className="finale-dock">
          <button
            type="button"
            className={`bgm-player bgm-player--finale ${bgmPlaying ? 'is-playing' : ''} ${bgmLoading ? 'is-loading' : ''} ${bgmError ? 'is-error' : ''}`}
            onClick={toggleBgm}
            aria-label={bgmAria}
            aria-pressed={bgmPlaying}
          >
            <span className="bgm-disc" aria-hidden="true" />
            <span className="bgm-copy">
              <span className="bgm-kicker pixel">{bgmKicker}</span>
              <span className="bgm-title">{bgmTitle}</span>
              <span className="bgm-sub">《这年绝活同行》· 我们为这次大会专门写的一首歌</span>
            </span>
            <span className="bgm-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </button>
          <div className="finale-links">
            <a href={LINKS.album} target="_blank" rel="noreferrer">现场相册 <ArrowUpRight size={15} /></a>
            <a href="#top">回到顶部 ↑</a>
          </div>
        </div>
      </footer>

      {lightbox && <Lightbox items={lightbox.items} index={lightbox.index} onClose={closeLightbox} onIndex={changeLightbox} />}
    </>
  );
}

export default App;
