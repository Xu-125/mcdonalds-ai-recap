import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/recap';
import type { ProjectItem } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const TIER_LABEL: Record<ProjectItem['tier'], string> = {
  first: '最多鸡腿奖',
  second: '食至名归奖',
  third: '薯你敢想奖',
  onsite: '现场人气',
};

export default function KioskSection() {
  const [active, setActive] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <section className="chapter kiosk-chapter" id="kiosk">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">06</span>
          <h2 className="chapter-title pixel">欢迎光临，今天的新品可以直接试玩</h2>
          <p className="chapter-kicker">11 组作品全部上菜单 · 点击点单</p>
        </div>

        <p className="chapter-lede">
          100 分钟，一道题，11 组作品。有能做的游戏，有能玩的工具，也有把羊玩出花来的小应用。
          今天不做展板，把它们全部放进一台点餐机——想试哪一道，直接点。
        </p>

        <div className="kiosk-frame">
          <div className="kiosk-topbar">
            <div className="kiosk-brand">
              <img src={media('joint-badge.png')} alt="AI 绝活大会" />
              <span className="pixel">AI 绝活大会 · 今日菜单</span>
            </div>
            <div className="kiosk-status pixel">
              <i aria-hidden="true" />
              11 组新品 · 现场开造
            </div>
          </div>

          <div className="kiosk-board">
            {PROJECTS.map((p, i) => (
              <button
                type="button"
                key={p.id}
                className={`kiosk-item kiosk-item--${p.tier}`}
                onClick={() => setActive(p)}
                aria-label={`查看作品 ${p.title}`}
              >
                <span className="kiosk-item-no pixel">{String(i + 1).padStart(2, '0')}</span>
                <div className="kiosk-item-media">
                  {p.image ? (
                    <img src={media(p.image)} alt="" />
                  ) : (
                    <span className="kiosk-item-fallback pixel" aria-hidden="true">羊</span>
                  )}
                  <span className="kiosk-item-tier pixel">{TIER_LABEL[p.tier]}</span>
                </div>
                <div className="kiosk-item-body">
                  <h3>{p.title}</h3>
                  <p>{p.group}</p>
                  <span className="kiosk-item-votes pixel">{p.votes} {p.demoUrl ? '· 可试玩' : ''}</span>
                </div>
                <span className="kiosk-item-plus pixel" aria-hidden="true">点单 +</span>
              </button>
            ))}
          </div>

          <div className="kiosk-footer pixel">
            <span>今日新品 · 全部由 Builder 在 100 分钟内现场完成</span>
            <span>向上滑，看看他们怎么做到 →</span>
          </div>
        </div>
      </div>

      {active && (
        <div className="kiosk-modal-backdrop" onClick={() => setActive(null)}>
          <article className="kiosk-modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="kiosk-modal-close" onClick={() => setActive(null)} aria-label="关闭">
              <X size={22} />
            </button>
            <div className="kiosk-modal-head">
              <span className="pixel">AI 绝活大会 · 今日新品</span>
              <span className="kiosk-modal-tier">{TIER_LABEL[active.tier]} · {active.votes}</span>
            </div>
            <div className="kiosk-modal-media">
              {active.image ? (
                <img src={media(active.image)} alt={active.title} />
              ) : (
                <span className="kiosk-item-fallback pixel" aria-hidden="true">羊</span>
              )}
            </div>
            <div className="kiosk-modal-body">
              <h3>{active.title}</h3>
              <p className="kiosk-modal-group">{active.group}</p>
              <p className="kiosk-modal-desc">{active.description}</p>
              <div className="kiosk-modal-members">
                <span className="pixel">制作团队</span>
                <p>{active.members}</p>
              </div>
              <div className="kiosk-modal-actions">
                {active.demoUrl && (
                  <a href={active.demoUrl} target="_blank" rel="noreferrer" className="kiosk-btn kiosk-btn--primary">
                    直接试玩 <ArrowUpRight size={15} />
                  </a>
                )}
                {active.repoUrl && (
                  <a href={active.repoUrl} target="_blank" rel="noreferrer" className="kiosk-btn">
                    看源码 <ArrowUpRight size={15} />
                  </a>
                )}
                {!active.demoUrl && !active.repoUrl && (
                  <span className="kiosk-btn kiosk-btn--off">现场展示 · 暂无线上的链接</span>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
