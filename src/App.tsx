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
  const bgmRef = useRef<HTMLAudioElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const finaleVideoRef = useRef<HTMLVideoElement>(null);
  const filmVideoRef = useRef<HTMLVideoElement>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightbox = useCallback((i: number) => setLightbox((prev) => (prev ? { ...prev, index: i } : null)), []);

  const toggleBgm = () => {
    const audio = bgmRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setBgmPlaying(false));
    } else {
      audio.pause();
    }
  };

  const openSingle = useCallback((src: string) => {
    const item: PhotoItem = { src, title: '作品画面', tag: '', category: 'Demo', caption: '' };
    setLightbox({ items: [item], index: 0 });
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
                <img className="huazi-img" src={media('huazi-title.webp')} alt="" />
              </h1>
              <button
                type="button"
                className={`bgm-player ${bgmPlaying ? 'is-playing' : ''}`}
                onClick={toggleBgm}
                aria-label={bgmPlaying ? '暂停 AI 绝活大会 BGM' : '点击播放 AI 绝活大会 BGM'}
                aria-pressed={bgmPlaying}
              >
                <span className="bgm-disc" aria-hidden="true" />
                <span className="bgm-copy">
                  <span className="bgm-kicker pixel">{bgmPlaying ? '正在播放 · 点击暂停' : 'AI 绝活大会 · 专属 BGM'}</span>
                  <span className="bgm-title">{bgmPlaying ? '正在播放《这年绝活同行》' : '点击播放 AI 绝活大会 BGM'}</span>
                  <span className="bgm-sub">《这年绝活同行》· 我们为这次大会专门写的一首歌</span>
                </span>
                <span className="bgm-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              </button>
              <audio
                ref={bgmRef}
                src={media('juehuo-bgm.m4a')}
                loop
                preload="metadata"
                onPlay={() => setBgmPlaying(true)}
                onPause={() => setBgmPlaying(false)}
                onEnded={() => setBgmPlaying(false)}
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
                aria-label="豆包手持鸡腿的动态形象，身后烟花绽放"
              />
            </div>
          </div>
        </header>

        <section className="prologue" id="prologue">
          <div className="container">
            <div className="prologue-head">
              <p className="chapter-eyebrow pixel">2026 · AI 绝活大会</p>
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
          <div className="container">
            <div className="story-head">
              <p className="chapter-eyebrow pixel">01 / 散场以后</p>
              <h2 className="simple-title pixel">还不想散场</h2>
            </div>
            <div className="afterglow-layout">
              <div className="story-copy">
                <p className="story-lead">晚上 7 点 40 分，拍完合影，麦当劳二楼的桌子还没收，群里已经弹出一条条新消息。</p>
                <p>李祥瑞在朋友圈写：“辛苦了一年，加个鸡腿吧🍗 这次豆包工作买单，鸡腿、汉堡、薯条和 token 都管够。”那天现场还抽了 100 个鸡腿，有人晒战利品，有人发刚做完的作品，也有人反复说，年底还能在这儿见到老朋友，真好。</p>
              </div>
              <div className="afterglow-quotes">
                <figure>
                  <img src={media('avatar-li-xiangrui.webp')} alt="" />
                  <div>
                    <blockquote>“大家也真个个豆有绝活，真没想到年底还能在这儿再见到老胡，开心～”</blockquote>
                    <figcaption>李祥瑞 · 朋友圈</figcaption>
                  </div>
                </figure>
                <figure>
                  <img src={media('avatar-tutu-elle.webp')} alt="" />
                  <div>
                    <blockquote>“居然直接发给她就可以兑换诶”“如此之智慧的豆包工作”</blockquote>
                    <figcaption>图图 Elle · 聊天框</figcaption>
                  </div>
                </figure>
                <figure>
                  <img src={media('avatar-bamboo-aizhuzishuo.webp')} alt="" />
                  <div>
                    <blockquote>“你们的活动办得好 hhh”“请毕导真的太有眼光了！”</blockquote>
                    <figcaption>AI 竹子说 · 聊天框</figcaption>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="day" id="day">
          <div className="container">
            <div className="story-head story-head--day">
              <p className="chapter-eyebrow pixel">02 / 12.28 · 上海</p>
              <h2 className="simple-title pixel">那天下午，大家坐到了一起</h2>
              <p className="story-lede">下午一点，麦当劳新梅广场店二楼开始进人。签到时不发票，发一副镭射塔罗牌——相同数字、不同花色的一桌，多出来的国王和王后拼在一起。有人举着牌满场找队友，有人先在打卡镜前拍了张拍立得。</p>
              <p className="story-lede">两点，四十多位 AI Builder 坐满了。主持人开口第一句是：“今天是 2026 年最后一个周一。本来是一周里班味最重的时候，今天咱们坐在麦当劳，先给忙了一整年的自己加个鸡腿。” 有人从杭州、北京一路认识过来，也有人是第一次见面。</p>
            </div>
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

        <section className="talks-interlude" id="talks">
          <div className="container">
            <div className="story-head">
              <p className="chapter-eyebrow pixel">04 / 14:50 圆桌 · 15:30 开放麦</p>
              <h2 className="simple-title pixel">他们到底在聊什么</h2>
            </div>
            <div className="talks-story">
              <p className="story-lead">14:50，五位《豆包工作蓝皮书》联创坐下来。过去一年，他们评测了 158 款主流模型——国外 76 款、国内 82 款。聊到最后，反复出现的一句话是：AI 正在从「能聊」变成「能交付」。</p>
              <blockquote className="talk-pull">“飞书就像一家线上的公司，豆包工作相当于这家公司的大总管。”<cite>摸鱼小李 · 圆桌</cite></blockquote>
              <p>甲木接着说，飞书加豆包工作，归到一个词就是 AI 时代的数据资产沉淀；袋鼠帝说，让 AI 更好工作的第一步，永远是承接上下文。没有谁在讲概念，讲的都是自己每天怎么把活交出去。</p>
              <p>15:30，麦克风递给台下。Table for Six 的詹子扬讲了一个反直觉的产品——《有时好的 AI 产品不必让人知道它是 AI》：两个非技术人员花一周做出初版，十几个人跑出百人规模。泛函把招聘做到 90% 自动化，每天回 300–500 条私信；Esther不二和蔡不菜，两个前同事先后裸辞，把文科生的脆弱感做成产品，小红书从 3 万涨到 10 万粉。</p>
              <p>最后上台的老胡，是零代码基础的前货拉拉司机。一台战损版 MacBook、69 元入坑，他带着 100 多位零基础大一新生，做出了 57 件反诈 AIGC 作品。他拿起鸡腿麦克风说：“遇事不懂问豆包，满屏洋文找豆包，撞见术语弹报错——干脆直接甩豆包！”</p>
              <p>台上不一定每次都丝滑。分享超时、台下走神，主持人抽了一轮麦克风奖品，把大家叫回座位；等老胡开口，场子又热了起来。16:30，大家休息十分钟，吃点东西。下一轮，就没有人只是坐着听了。</p>
            </div>
          </div>
        </section>

        <section className="works" id="works">
          <div className="container">
            <div className="story-head story-head--works">
              <p className="chapter-eyebrow pixel">05 / 16:40 开造 · 18:30 加鸡腿</p>
              <h2 className="simple-title pixel">围着一只羊</h2>
              <p className="story-lede">下午 4 点 40 分，题目发下来：一只羊。100 分钟，自由组队。餐厅的桌子变成了临时工位：有人画草图，有人写代码，也有人把刚想到的点子整个推翻。6 点 20 分，100 分钟到点；6 点半，大家举起鸡腿牌，开始投票。</p>
              <p className="story-lede">11 组作品，每组 3 分钟。第 10 组的《一织到底》把羊做成一家 3D 羊毛毡店：剪羊毛、挑颜色、织围巾，剃满 100% 还能解锁同款，再加 15 款图鉴和拼单裂变。PRD 和 3D 毛毡视觉交给豆包工作，半小时出了首版。最后，14 票，全场最高，毕导也投了 1 票。</p>
              <p className="story-lede story-lede--aside">可那天更让人记住的，是每个组员站到台前，用 3 分钟讲清楚自己做了一个什么东西。</p>
            </div>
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

      <footer className="finale">
        <PixelSky />
        <div className="container finale-inner">
          <div className="finale-content">
            <p className="finale-date pixel">2026 → 2027</p>
            <h2 className="pixel">辛苦一年，<br />给自己加个鸡腿。</h2>
            <div className="finale-copy">
              <p>这一年，我们见过 628 个人带着电脑坐满会场，也见过 297 个人在台风天赶来；在上海，50 个人关起门聊了 5 个小时。到了年末，又有 40 多位朋友聚到一起，聊得投入，也做出了新的东西。</p>
              <p>辛苦一年，给自己加个鸡腿。希望这一年，你收获了自己的新绝活，也认识了更多能一起接着造的朋友。</p>
              <p className="finale-2027 pixel">2027，AI 绝活大会继续陪伴。</p>
            </div>
            <p className="finale-credit pixel">全程由豆包工作提供创作支持</p>
            <div className="finale-links">
              <a href={LINKS.album} target="_blank" rel="noreferrer">现场相册 <ArrowUpRight size={15} /></a>
              <a href="#top">回到顶部 ↑</a>
            </div>
          </div>
          <div className="finale-mascot">
            <video
              ref={finaleVideoRef}
              src={media('doubao-mascot.mp4')}
              poster={media('mascot-poster.webp')}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="豆包手持鸡腿的动态形象，身后烟花绽放"
            />
          </div>
        </div>
      </footer>

      {lightbox && <Lightbox items={lightbox.items} index={lightbox.index} onClose={closeLightbox} onIndex={changeLightbox} />}
    </>
  );
}

export default App;
