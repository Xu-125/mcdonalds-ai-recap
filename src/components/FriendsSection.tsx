import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CREATORS } from '../data/recap';
import type { CreatorGuest } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const CATEGORY_LABEL: Record<CreatorGuest['category'], string> = {
  roundtable: '圆桌朋友',
  skill: '开源作者',
  community: '社区朋友',
};

export default function FriendsSection() {
  const [active, setActive] = useState<CreatorGuest | null>(null);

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
    <section className="chapter friends-chapter" id="friends">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">02</span>
          <h2 className="chapter-title pixel">原来他们也来了</h2>
          <p className="chapter-kicker">过去一年，你可能刷到过他们中的很多人。</p>
        </div>

        <p className="chapter-lede">
          那天来了 40 多位 Builder：有人写蓝皮书，有人做开源 Skill，有人把 AI 用进了自己的公司，
          也有人只是带着一台电脑和一个还没做完的点子。先看看这张大合影，再点开每一张脸。
        </p>

        <figure className="friends-group">
          <img src={media('all-clear-group.webp')} alt="12.28 AI 绝活大会全员通关合影插画" width={1536} height={1024} />
          <figcaption>
            <span className="pixel">2026.12.28 · ALL CLEAR</span>
            <span>全员通关。那天来的朋友，都在这里。</span>
          </figcaption>
        </figure>

        <div className="friends-wall-head">
          <h3 className="pixel">翻到合照背后</h3>
          <span>{CREATORS.length} 位已核验创作者、开发者与社区朋友 · 点击头像看是谁</span>
        </div>

        <div className="friends-wall">
          {CREATORS.map((person) => (
            <button
              type="button"
              key={person.id}
              className={`friend-tile friend-tile--${person.category}`}
              onClick={() => setActive(person)}
              aria-label={`查看 ${person.name} 的介绍`}
            >
              <img src={media(person.avatar)} alt="" />
              <span className="friend-tile-main">
                <strong>{person.name}</strong>
                <em>{CATEGORY_LABEL[person.category]}</em>
              </span>
              <span className="friend-tile-plus" aria-hidden="true">+</span>
            </button>
          ))}
        </div>

        <p className="friends-foot">
          还有当晚的主办方、志愿者，以及第一次见面的新朋友。
          <strong>AI 绝活大会这一年，慢慢认识了一群愿意动手的人。</strong>
        </p>
      </div>

      {active && (
        <div className="friend-modal-backdrop" onClick={() => setActive(null)}>
          <article className="friend-modal" role="dialog" aria-modal="true" aria-label={`${active.name} 的介绍`} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="friend-modal-close" onClick={() => setActive(null)} aria-label="关闭">
              <X size={22} />
            </button>
            <header className="friend-modal-head">
              <img src={media(active.avatar)} alt="" />
              <div>
                <span className="friend-modal-cat pixel">{CATEGORY_LABEL[active.category]}</span>
                <h3>{active.name}</h3>
                <p>{active.role}</p>
              </div>
            </header>
            <p className="friend-modal-bio">{active.oneLiner}</p>
            <div className="friend-modal-tags">
              {active.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="friend-modal-links">
              {active.links.slice(0, 4).map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                  {link.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
