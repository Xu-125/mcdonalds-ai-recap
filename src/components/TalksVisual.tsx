import type { CSSProperties } from 'react';
import PixelBurst from './PixelBurst';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const JUDGMENTS = [
  {
    key: '从「对话」到「养 AI」',
    viz: 'evolve',
    quote: '把每次交互沉淀为 Skill、习惯和长期上下文——AI 的动词，正从「对话」变成「养」。',
    by: '刘聪NLP · 圆桌',
    tone: 'gold',
  },
  {
    key: '8/10 vs 100/100',
    viz: 'ratio',
    quote: '个人看 8/10 的惊喜率，企业看 100/100 的稳定性；100 次里，不能漏掉那 1 次。',
    by: '甲木 · 圆桌',
    tone: 'red',
  },
  {
    key: '向悬崖狂奔',
    viz: 'cliff',
    quote: '无效流程被 AI 提效，不是进步，是向悬崖狂奔；先改流程，再让 AI 接手。',
    by: '泛函 · 开放麦',
    tone: 'gold',
  },
  {
    key: 'AI 匹配，人类见面',
    viz: 'meet',
    quote: 'AI 在 24 小时里完成数千人匹配、话题卡与调度，唯独把「面对面交朋友」留给人类。',
    by: '詹子扬 · Table for Six',
    tone: 'red',
  },
];

const ROUND_QUOTES = [
  {
    tag: '大总管',
    quote: '飞书就像一家线上的公司，豆包工作相当于这家公司的大总管。',
    by: '摸鱼小李',
  },
  {
    tag: '数据资产',
    quote: '飞书加豆包工作，归到一个词就是 AI 时代的数据资产沉淀。',
    by: '甲木',
  },
  {
    tag: '承接上下文',
    quote: '让 AI 更好工作的第一步，永远是承接上下文。',
    by: '袋鼠帝',
  },
];

const OPEN_MICS = [
  {
    no: '01',
    photo: 'live_openmic_t46.webp',
    big: '10 万+',
    unit: '月活',
    hook: '好的 AI 产品，不必让人知道它是 AI',
    sub: '2 个非技术人，1 周做出初版',
    speaker: '詹子扬 · Table for Six',
  },
  {
    no: '02',
    photo: 'live_openmic_fanhan.webp',
    big: '90%',
    unit: '招聘自动化',
    hook: '日回 300–500 条私信',
    sub: '别堆「三省六部制」，先跑通业务线',
    speaker: '泛函 · AI 猎头',
  },
  {
    no: '03',
    photo: 'live_openmic_esther.webp',
    big: '3万→10万',
    unit: '小红书粉丝',
    hook: '两个前同事，先后裸辞做内容',
    sub: '创造环境、真实生活、固定搭档',
    speaker: 'Esther不二 & 蔡不菜',
  },
  {
    no: '04',
    photo: 'live_openmic_laohu.webp',
    big: '57 件',
    unit: '反诈 AIGC 作品',
    hook: '69 元入坑，带 100+ 学生',
    sub: '前货拉拉司机 · 最会用 AI 的普通人',
    speaker: '胡宏基（老胡）',
  },
];

export default function TalksVisual() {
  return (
    <section className="talks-visual" id="talks">
      <div className="container">
        <div className="story-head reveal">
          <p className="chapter-eyebrow pixel">04 / 14:50 圆桌 · 15:30 开放麦</p>
          <h2 className="simple-title pixel">他们到底在聊什么</h2>
        </div>

        <div className="talk-cognition reveal">
          <PixelBurst className="talk-cognition-burst" count={16} />
          <div className="talk-cognition-head">
            <span className="talk-cognition-kicker pixel">现场 AI 判断</span>
            <h3 className="talk-cognition-title">
              <span>AI 正在从</span>
              <b>「能聊」</b>
              <i aria-hidden="true">→</i>
              <b className="is-em">「能交付」</b>
            </h3>
            <p><b>5</b> 位圆桌联创 · <b>4</b> 场开放麦 · 都是真的在用 AI 做事的人</p>
          </div>
          <div className="talk-judgments">
            {JUDGMENTS.map((j, i) => (
              <article
                className={`talk-judgment ${j.tone === 'red' ? 'is-red' : ''}`}
                key={j.key}
                style={{ '--d': `${i * 90}ms` } as CSSProperties}
              >
                <span className="talk-judgment-mark pixel" aria-hidden="true">“</span>
                <div className="talk-judgment-head">
                  <h4 className="talk-judgment-key pixel">{j.key}</h4>
                  <span className="talk-judgment-viz" aria-hidden="true">
                    {j.viz === 'evolve' && (
                      <span className="tj-viz tj-viz--evolve">
                        <span className="tj-chip">对话</span>
                        <i>→</i>
                        <span className="tj-stack"><i>Skill</i><i>习惯</i><i>上下文</i></span>
                      </span>
                    )}
                    {j.viz === 'ratio' && (
                      <span className="tj-viz tj-viz--ratio">
                        <span className="tj-ring" style={{ '--p': '80%' } as CSSProperties}><b>8/10</b><em>个人</em></span>
                        <span className="tj-ring is-full" style={{ '--p': '100%' } as CSSProperties}><b>100/100</b><em>企业</em></span>
                      </span>
                    )}
                    {j.viz === 'cliff' && (
                      <span className="tj-viz tj-viz--cliff">
                        <svg viewBox="0 0 132 36">
                          <path d="M4 7 H34 V14 H60 V20 H86 V29 H124" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="4" cy="7" r="2.4" fill="currentColor" />
                          <path d="M116 23 L128 30 L116 32" fill="none" stroke="#ff9f8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>先改流程</span>
                      </span>
                    )}
                    {j.viz === 'meet' && (
                      <span className="tj-viz tj-viz--meet">
                        <span className="tj-net">{Array.from({ length: 9 }, (_, k) => <i key={k} />)}</span>
                        <i>→</i>
                        <span className="tj-faces"><i /><i /></span>
                      </span>
                    )}
                  </span>
                </div>
                <blockquote>{j.quote}</blockquote>
                <cite>{j.by}</cite>
              </article>
            ))}
          </div>
        </div>

        <div className="talk-quote-row">
          {ROUND_QUOTES.map((q, i) => (
            <figure className="talk-quote-card reveal" key={q.by} style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <span className="talk-quote-mark" aria-hidden="true">“</span>
              <span className="talk-quote-tag pixel">{q.tag}</span>
              <blockquote>{q.quote}</blockquote>
              <figcaption>{q.by} · 圆桌</figcaption>
            </figure>
          ))}
        </div>

        <div className="openmic-head reveal">
          <span className="pixel">15:30 · 鸡腿麦克风</span>
          <h3>4 场开放麦，4 个真故事</h3>
        </div>

        <div className="openmic-visual-grid">
          {OPEN_MICS.map((m, i) => (
            <article className="openmic-visual openmic-visual--clean reveal" key={m.no} style={{ '--d': `${i * 80}ms` } as CSSProperties}>
              <div className="openmic-photo">
                <img src={media(m.photo)} alt={m.hook} />
                <span className="openmic-visual-no pixel">{m.no}</span>
                <span className="openmic-photo-tag pixel">鸡腿麦克风</span>
              </div>
              <div className="openmic-visual-copy">
                <div className="openmic-visual-metric">
                  <strong className="pixel">{m.big}</strong>
                  <span>{m.unit}</span>
                </div>
                <h4>{m.hook}</h4>
                <p>{m.sub}</p>
                <cite>{m.speaker}</cite>
              </div>
            </article>
          ))}
        </div>

        <figure className="talks-hilite reveal">
          <img src={media('live_openmic_laohu.webp')} alt="" />
          <blockquote>“遇事不懂问豆包工作，满屏洋文找豆包工作，撞见术语弹报错——<em>干脆直接甩豆包工作！</em>”</blockquote>
          <figcaption>胡宏基（老胡）· 鸡腿麦克风</figcaption>
        </figure>

        <div className="talks-scene-note reveal">
          <span className="talks-scene-tag pixel">现场小插曲</span>
          <p>分享超时、台下走神；<em>老胡</em>一开口，全场又热了起来。</p>
        </div>
      </div>
    </section>
  );
}
