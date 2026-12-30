import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const ACTS = [
  {
    time: '16:40',
    label: '出题',
    title: '同一道题：一只羊',
    desc: '固定题目、自由组队，100 分钟，用豆包工作把想法做成能演示的作品。',
  },
  {
    time: '16:45–18:20',
    label: '开造',
    title: '餐桌变成临时工作室',
    desc: '有人画草图，有人写代码，有人把刚想到的点子推翻重来。100 分钟里，餐厅的桌子就是工位。',
  },
  {
    time: '18:30–19:40',
    label: '交作业',
    title: '每组 3 分钟，把作品端上桌',
    desc: '现场路演、公开投票。每人手里有鸡腿票，只能投给别桌。白板上的票数一笔一笔往上加。',
  },
];

export default function HackathonSection() {
  return (
    <section className="chapter hack-chapter" id="hackathon">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">05</span>
          <h2 className="chapter-title pixel">下午 4 点 40 分，讲 AI 的人都得交作业了</h2>
          <p className="chapter-kicker">100 分钟 · 同一道题 · 11 组现场交付</p>
        </div>

        <p className="chapter-lede">
          听了一下午，轮到所有人动手。没有提前准备的展示，没有精修过的 PPT，
          只有一个刚发下来的题目、一台打开的电脑，和身边几个刚认识三小时的队友。
        </p>

        <div className="hack-clock">
          <div className="hack-clock-time">
            <span className="pixel">16:40</span>
            <i aria-hidden="true">→</i>
            <span className="pixel">18:20</span>
          </div>
          <div className="hack-clock-meta">
            <strong>100</strong>
            <span>分钟开造</span>
          </div>
          <div className="hack-clock-meta">
            <strong>11</strong>
            <span>组作品上桌</span>
          </div>
          <div className="hack-clock-meta">
            <strong>3</strong>
            <span>分钟路演</span>
          </div>
        </div>

        <div className="hack-gallery">
          <figure className="hack-photo hack-photo--hero">
            <img src={media('live_hackathon_pano.webp')} alt="100 分钟开造现场全景" />
            <figcaption className="pixel">16:45 · 全场开造</figcaption>
          </figure>
          <figure className="hack-photo">
            <img src={media('moment-29.webp')} alt="现场白板计票与讨论" />
            <figcaption className="pixel">白板、草稿和一讨论就停不下来的桌</figcaption>
          </figure>
          <figure className="hack-photo">
            <img src={media('live_voting_peak.webp')} alt="鸡腿牌投票现场" />
            <figcaption className="pixel">18:30 · 鸡腿牌举起来</figcaption>
          </figure>
        </div>

        <div className="hack-acts">
          {ACTS.map((act) => (
            <article key={act.time}>
              <span className="hack-act-time pixel">{act.time}</span>
              <span className="hack-act-label pixel">{act.label}</span>
              <h3>{act.title}</h3>
              <p>{act.desc}</p>
            </article>
          ))}
        </div>

        <div className="hack-footer">
          <div className="field-note field-note--inline">
            <img src={media('avatar-li-xiangrui.webp')} alt="" />
            <div>
              <strong>李祥瑞 · 现场朋友圈</strong>
              <p>“鸡腿、汉堡、薯条和 token 都管够，吃撑了接着 vibe coding 哈哈～”</p>
            </div>
          </div>
          <div className="hack-awards">
            <p><strong>最多鸡腿奖</strong> · 第 10 组《一织到底》 · 14 票全场最高</p>
            <p><strong>食至名归奖</strong> · 国王与王后组、第 05 组 · 12 票并列</p>
            <p><strong>薯你敢想奖</strong> · 第 08 组、第 02 组、第 06 组</p>
          </div>
          <a className="hack-album-link" href={LINKS.album} target="_blank" rel="noreferrer">
            那天还有 539 张现场照片，都在云相册 <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
