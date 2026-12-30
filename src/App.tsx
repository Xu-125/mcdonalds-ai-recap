import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LINKS } from './data/recap';
import PixelSky from './components/PixelSky';
import GlobalFireworks from './components/GlobalFireworks';
import NeonCity from './components/NeonCity';
import YearRouteMap from './components/YearRouteMap';
import AfterglowSection from './components/AfterglowSection';
import FriendsSection from './components/FriendsSection';
import TalksSection from './components/TalksSection';
import WorkflowsSection from './components/WorkflowsSection';
import HackathonSection from './components/HackathonSection';
import KioskSection from './components/KioskSection';
import TakeawaySection from './components/TakeawaySection';
import './App.css';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const NAV_ITEMS = [
  { id: 'afterglow', label: '散场后' },
  { id: 'talks', label: '聊什么' },
  { id: 'hackathon', label: '交作业' },
  { id: 'kiosk', label: '作品' },
  { id: 'takeaway', label: '带走' },
];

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

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const finaleVideoRef = useRef<HTMLVideoElement>(null);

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

        <AfterglowSection />
        <FriendsSection />
        <TalksSection />
        <WorkflowsSection />
        <HackathonSection />
        <KioskSection />
        <TakeawaySection />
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
    </>
  );
}

export default App;
