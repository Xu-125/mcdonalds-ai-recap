import { GUESTS, INSIGHTS, OPEN_MICS } from '../data/recap';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

export default function TalksSection() {
  return (
    <section className="chapter talks-chapter" id="talks">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">03</span>
          <h2 className="chapter-title pixel">他们到底在聊什么？</h2>
          <p className="chapter-kicker">圆桌 5 人 · 开放麦 4 场 · 6 小时妙记实录</p>
        </div>

        <p className="chapter-lede">
          把最会用 AI 的一群人关在一起，他们聊的不是哪个模型又刷了榜，
          而是这一年里，谁真的把 AI 用进了自己的工作、团队和生活。
          有共识，有分歧，也有只有这群人坐在一起才会冒出来的真话。
        </p>

        <div className="talk-block">
          <div className="talk-block-head">
            <span className="talk-label pixel">圆桌 · 14:50–15:30</span>
            <h3 className="pixel">这一年，我们用 AI 做成了什么？</h3>
            <p>摸鱼小李、甲木、刘聪NLP、袋鼠帝、苍何——5 位《豆包工作蓝皮书》联创坐在一起，复盘 2026 年 158 款主流模型之后，人与 AI 到底怎么一起工作。</p>
          </div>

          <div className="talk-guests">
            {GUESTS.map((g, i) => (
              <article className={`talk-guest ${i === 0 ? 'talk-guest--lead' : ''}`} key={g.name}>
                <div className="talk-guest-person">
                  <img src={media(g.avatar)} alt="" />
                  <div>
                    <strong>{g.name}</strong>
                    <span>{g.handle}</span>
                  </div>
                </div>
                {g.name === '苍何' ? (
                  <p className="talk-guest-quote talk-guest-quote--plain">手机一句指令，家里的电脑 24 小时待命。</p>
                ) : (
                  <blockquote className="talk-guest-quote">“{g.quote}”</blockquote>
                )}
                <h4>{g.headline}</h4>
                <p className="talk-guest-summary">{g.summary}</p>
                <span className="talk-guest-no pixel">{String(i + 1).padStart(2, '0')}</span>
              </article>
            ))}
          </div>

          <div className="field-note field-note--right">
            <img src={media('avatar-bamboo-aizhuzishuo.webp')} alt="" />
            <div>
              <strong>AI 竹子说</strong>
              <p>“请毕导真的太有眼光了！”</p>
            </div>
          </div>
        </div>

        <div className="talk-block">
          <div className="talk-block-head">
            <span className="talk-label pixel">鸡腿麦克风 · 开放麦 4 场</span>
            <h3 className="pixel">我有一个不太成熟的想法</h3>
            <p>4 组分享者，带着自己正在做的事上台。不是成功学，是还在路上的真实实验。</p>
          </div>

          <div className="openmic-grid">
            {OPEN_MICS.map((m) => (
              <article className="openmic-card" key={m.no}>
                <div className="openmic-photo">
                  <img src={media(m.photo)} alt={m.title} />
                  <span className="openmic-no pixel">{m.no}</span>
                </div>
                <div className="openmic-body">
                  <span className="openmic-metric pixel">{m.metric}</span>
                  <h4>{m.title}</h4>
                  <p className="openmic-speaker">{m.speaker}</p>
                  <p className="openmic-desc">{m.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="field-note field-note--left">
            <img src={media('avatar-bamboo-aizhuzishuo.webp')} alt="" />
            <div>
              <strong>AI 竹子说</strong>
              <p>“你们的活动办得好 hhh”</p>
              <p>“辛苦了！真的很专业氛围很好”</p>
            </div>
          </div>
        </div>

        <div className="talk-insights">
          <p className="talk-insights-title pixel">聊到最后，留给今年还在做东西的人</p>
          <div className="talk-insights-list">
            {INSIGHTS.slice(0, 4).map((it, i) => (
              <article key={it.title}>
                <span className="pixel">{String(i + 1).padStart(2, '0')}</span>
                <h4>{it.title}</h4>
                <p>{it.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
