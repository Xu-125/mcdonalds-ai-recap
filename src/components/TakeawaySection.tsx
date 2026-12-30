import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS, PROJECTS, SKILLS } from '../data/recap';

const projectLinks = PROJECTS.filter((p) => p.demoUrl || p.repoUrl);

export default function TakeawaySection() {
  const [open, setOpen] = useState(true);

  return (
    <section className="chapter takeaway-chapter" id="takeaway">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">07</span>
          <h2 className="chapter-title pixel">吃完这顿饭，还有什么可以打包带走？</h2>
          <p className="chapter-kicker">Skills · 蓝皮书 · 作品源码 · 现场资料 · 朋友通讯录</p>
        </div>

        <p className="chapter-lede">
          饭会吃完，场会散掉，但这一年攒下来的方法、工具和愿意一起接着造的人，
          可以装进一个纸袋里带走。点开看看里面装了什么。
        </p>

        <div className={`takeaway-wrap ${open ? 'is-open' : ''}`}>
          <div className="takeaway-bag-col">
            <div className="takeaway-bag" aria-hidden="true">
              <div className="takeaway-bag-handle" />
              <div className="takeaway-bag-fold" />
              <div className="takeaway-bag-body">
                <span className="takeaway-bag-brand pixel">AI 绝活大会</span>
                <strong className="takeaway-bag-title pixel">辛苦一年，<br />加个鸡腿。</strong>
                <span className="takeaway-bag-stamp pixel">TAKE AWAY<br />12.28 · 上海</span>
              </div>
              <div className="takeaway-bag-bottom pixel">DOUBAO WORK × MCDONALD'S</div>
            </div>
            <button type="button" className="takeaway-toggle pixel" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? '收一收纸袋' : '打开看看里面有什么'}
            </button>
          </div>

          <div className="takeaway-items">
            <article className="takeaway-item takeaway-item--bluebook">
              <span className="takeaway-item-no pixel">01</span>
              <h3>豆包工作蓝皮书</h3>
              <p>圆桌 5 位联创一起写的实战蓝皮书：覆盖个人提效与团队工作流。</p>
              <div className="takeaway-links">
                <a href={LINKS.bluebook} target="_blank" rel="noreferrer">在线阅读 <ArrowUpRight size={13} /></a>
                <a href={LINKS.bluebookRepo} target="_blank" rel="noreferrer">GitHub 源码 <ArrowUpRight size={13} /></a>
              </div>
            </article>

            <article className="takeaway-item takeaway-item--skills">
              <span className="takeaway-item-no pixel">02</span>
              <h3>Builder 亲荐的 Skills</h3>
              <p>现场创作者们自己做的开源技能，从公众号排版、知识蒸馏到热点监控。</p>
              <div className="takeaway-skills">
                {SKILLS.filter((s) => s.id !== 'S01').map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer" title={s.summary}>
                    {s.name.split(/[（(]/)[0].trim()} <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            </article>

            <article className="takeaway-item takeaway-item--works">
              <span className="takeaway-item-no pixel">03</span>
              <h3>作品和源码，打包带走</h3>
              <p>11 组现场作品全部留在菜单里，能试玩的直接点开，有源码的直接带走。</p>
              <div className="takeaway-links">
                <a href="#kiosk">回到今日菜单 ↑</a>
                {projectLinks.slice(0, 4).map((p) => (
                  <a key={p.id} href={p.repoUrl || p.demoUrl || '#'} target="_blank" rel="noreferrer">
                    {p.title.replace(/[《》]/g, '').split('（')[0]} <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </article>

            <article className="takeaway-item takeaway-item--more">
              <span className="takeaway-item-no pixel">04</span>
              <h3>现场资料和朋友</h3>
              <p>参会指南、现场云相册，还有那天来的每一个人。</p>
              <div className="takeaway-links">
                <a href={LINKS.guide} target="_blank" rel="noreferrer">参会指南 <ArrowUpRight size={13} /></a>
                <a href={LINKS.album} target="_blank" rel="noreferrer">现场云相册 <ArrowUpRight size={13} /></a>
                <a href="#friends">创作者通讯录 ↑</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
