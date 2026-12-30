import { GUESTS, OPEN_MICS } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const CANGHE = GUESTS[4];
const XIAOLI = GUESTS[0];
const LAOHU = OPEN_MICS[3];

export default function WorkflowsSection() {
  return (
    <section className="chapter workflows-chapter" id="workflows">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">04</span>
          <h2 className="chapter-title pixel">他们平时是怎么使唤豆包工作的？</h2>
          <p className="chapter-kicker">不是产品演示，是三个真实的工作现场。</p>
        </div>

        <div className="workflow-opener">
          <span className="workflow-opener-tag pixel">先讲一个小故事</span>
          <p>
            活动那天，图图 Elle 收到一枚兑换码，不知道怎么用，干脆直接发给了豆包工作。
            她随后在聊天框里发了两句：
            <strong>“居然直接发给她就可以兑换诶”</strong>、<strong>“如此之智慧的豆包工作”</strong>。
            现场很多人对豆包工作的信任，就是从这种小事开始的。
          </p>
        </div>

        <div className="workflow-list">
          <article className="workflow-card workflow-card--canghe">
            <div className="workflow-person">
              <img src={media(CANGHE.avatar)} alt="" />
              <div>
                <span className="pixel">01 · 远程指挥</span>
                <h3>{CANGHE.name}</h3>
                <p>{CANGHE.handle}</p>
              </div>
            </div>
            <div className="workflow-main">
              <h4>手机发一句指令，家里的电脑就开始剪片、跑调研</h4>
              <p className="workflow-tagline">手机一句指令，家里的电脑 24 小时待命。剪视频、跑调研、读评论、改稿件，全部远程完成。</p>
              <p>{CANGHE.summary}</p>
              <div className="workflow-steps">
                <span>手机发指令</span>
                <i aria-hidden="true">→</i>
                <span>Mac mini 24h 待命</span>
                <i aria-hidden="true">→</i>
                <span>剪映出片</span>
                <i aria-hidden="true">→</i>
                <span>直存飞书</span>
                <i aria-hidden="true">→</i>
                <span>读评论改稿</span>
              </div>
              <div className="field-note field-note--inline">
                <img src={media('avatar-bamboo-aizhuzishuo.webp')} alt="" />
                <div>
                  <strong>AI 竹子说</strong>
                  <p>“用豆包工作一段提示词一次成片”</p>
                </div>
              </div>
            </div>
          </article>

          <article className="workflow-card workflow-card--laohu">
            <div className="workflow-person">
              <img src={media('avatar-hu-hongji.webp')} alt="" />
              <div>
                <span className="pixel">02 · 普通人逆袭</span>
                <h3>胡宏基（老胡）</h3>
                <p>{LAOHU.speaker} · 《最会用 AI 的普通人》</p>
              </div>
            </div>
            <div className="workflow-main">
              <h4>零代码基础，带着 100 多个大学生做出 57 件反诈 AIGC 作品</h4>
              <div className="workflow-numbers">
                <span><strong>69</strong> 元入坑</span>
                <span><strong>13</strong> 个企业模块</span>
                <span><strong>57</strong> 件反诈作品</span>
                <span><strong>100+</strong> 零基础学生</span>
              </div>
              <p>{LAOHU.desc}</p>
              <div className="workflow-quote-line">前货拉拉司机、零代码基础，却把 AI 用成了自己的工具箱和课堂。</div>
            </div>
          </article>

          <article className="workflow-card workflow-card--xiaoli">
            <div className="workflow-person">
              <img src={media(XIAOLI.avatar)} alt="" />
              <div>
                <span className="pixel">03 · 公司大总管</span>
                <h3>{XIAOLI.name}</h3>
                <p>{XIAOLI.handle}</p>
              </div>
            </div>
            <div className="workflow-main">
              <h4>飞书是线上公司，豆包工作相当于这家公司的大总管</h4>
              <blockquote>“{XIAOLI.quote}”</blockquote>
              <p>{XIAOLI.summary}</p>
              <div className="workflow-numbers">
                <span><strong>158</strong> 款主流模型</span>
                <span><strong>76</strong> 国外</span>
                <span><strong>82</strong> 国内</span>
                <span><strong>1</strong> 个能交付的大总管</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
