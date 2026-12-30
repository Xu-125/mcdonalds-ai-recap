const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

export default function AfterglowSection() {
  return (
    <section className="chapter afterglow" id="afterglow">
      <div className="container">
        <div className="chapter-head">
          <span className="chapter-num pixel">01</span>
          <h2 className="chapter-title pixel">散场以后</h2>
          <p className="chapter-kicker">活动散了，朋友圈和聊天框还亮着。</p>
        </div>

        <div className="afterglow-grid">
          <article className="ag-card ag-card--moment">
            <header className="ag-user">
              <img src={media('avatar-li-xiangrui.webp')} alt="" width={44} height={44} />
              <div>
                <strong>李祥瑞</strong>
                <span>朋友圈 · 12.28 晚</span>
              </div>
            </header>
            <div className="ag-moment-body">
              <p>辛苦了一年，加个鸡腿吧🍗</p>
              <p>这次豆包工作买单，鸡腿、汉堡、薯条和 token 都管够，吃撑了接着 vibe coding 哈哈～</p>
              <p>大家也真个个豆有绝活，真没想到年底还能在这儿再见到老胡，开心～</p>
            </div>
            <footer className="ag-likes">
              <i aria-hidden="true">♥</i>
              <span>很多朋友觉得很赞</span>
            </footer>
          </article>

          <article className="ag-card ag-card--chat">
            <header className="ag-user">
              <img src={media('avatar-tutu-elle.webp')} alt="" width={44} height={44} />
              <div>
                <strong>图图 Elle</strong>
                <span>聊天框 · 12.28</span>
              </div>
            </header>
            <div className="ag-bubbles">
              <p className="ag-bubble ag-bubble--left">居然直接发给她就可以兑换诶</p>
              <div className="ag-redeem-step">
                <span className="ag-step-dot" aria-hidden="true" />
                <span>她把兑换码直接发给了豆包工作</span>
                <i aria-hidden="true">→</i>
                <strong>兑换成功</strong>
              </div>
              <p className="ag-bubble ag-bubble--left ag-bubble--punch">如此之智慧的豆包工作</p>
            </div>
            <p className="ag-card-note">一张兑换码，换来一句现场金句。</p>
          </article>

          <article className="ag-card ag-card--bamboo">
            <header className="ag-user">
              <img src={media('avatar-bamboo-aizhuzishuo.webp')} alt="" width={44} height={44} />
              <div>
                <strong>AI 竹子说</strong>
                <span>聊天框 · 12.28</span>
              </div>
            </header>
            <div className="ag-bubbles ag-bubbles--dense">
              <p className="ag-bubble ag-bubble--left">用豆包工作一段提示词一次成片</p>
              <p className="ag-bubble ag-bubble--left">你们的活动办得好 hhh</p>
              <p className="ag-bubble ag-bubble--left">辛苦了！真的很专业氛围很好</p>
              <p className="ag-bubble ag-bubble--left ag-bubble--punch">请毕导真的太有眼光了！</p>
            </div>
            <p className="ag-card-note">办得好、很专业、还请对了人。散场后的三连夸，比任何复盘都直接。</p>
          </article>
        </div>

        <p className="afterglow-foot">
          有人晒战利品，有人发作品链接，有人已经开始想下一次做什么。
          <strong>故事，就从这里接着往回说。</strong>
        </p>
      </div>
    </section>
  );
}
