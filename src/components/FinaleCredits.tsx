import { useEffect, useRef, useState } from 'react';

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

const FLASHBACKS = [
  { time: '13:00', text: '麦当劳二楼，电脑和人都陆续到位', src: 'live_venue_mcd.webp', video: false },
  { time: '14:50', text: '五位联创，把 AI 聊到「能交付」', src: 'live_roundtable_5.webp', video: false },
  { time: '15:30', text: '老胡一开口，全场都热了', src: 'live_openmic_laohu.webp', video: false },
  { time: '16:40', text: '100 分钟，围着一只羊开造', src: 'live_hackathon_pano.webp', video: false },
  { time: '18:30', text: '举起鸡腿牌，投出最多鸡腿', src: 'live_voting_peak.webp', video: false },
  { time: '20:00', text: '2026 最后一个周一，全员通关', src: 'all-clear-group.webp', video: false },
  { time: '豆姐', text: '辛苦一年，加个鸡腿', src: 'mascot-poster.webp', video: true },
];

export default function FinaleCredits() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setPlaying(true);
        io.disconnect();
      }
    }, { threshold: 0.28 });
    io.observe(el);
    return () => io.disconnect();
  }, [runKey]);

  const replay = () => {
    setPlaying(false);
    setRunKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setPlaying(true));
    });
  };

  return (
    <div ref={rootRef} className={`cinema ${playing ? 'is-playing' : ''}`}>
      <div className="cinema-spotlight" aria-hidden="true" />
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="cinema-window">
        <div className="cinema-reel" key={runKey}>
          <div className="cr-block cr-open">
            <p className="cr-eyebrow pixel">2026 → 2027</p>
            <h2 className="pixel">辛苦一年，<br />给自己加个鸡腿。</h2>
            <p className="cr-sub pixel">AI 绝活大会 · 2026 片尾</p>
          </div>

          <span className="cr-rule" aria-hidden="true" />

          {FLASHBACKS.map((f, i) => (
            <figure className="cr-memory" key={`${f.time}-${i}`}>
              {f.video ? (
                <video className="cr-memory-video" src={media('doubao-mascot.mp4')} poster={media(f.src)} autoPlay muted loop playsInline preload="metadata" />
              ) : (
                <img src={media(f.src)} alt={f.text} />
              )}
              <figcaption>
                <span className="pixel">{f.time}</span>
                <p>{f.text}</p>
              </figcaption>
            </figure>
          ))}

          <span className="cr-rule" aria-hidden="true" />

          <div className="cr-block cr-story">
            <p>这一年，我们见过 628 个人带着电脑坐满会场，<br />也见过 297 个人在台风天赶来；</p>
            <p>在上海，50 个人关起门聊了 5 个小时。</p>
            <p>到了年末，又有 40 多位朋友聚到一起，<br />聊得投入，也做出了新的东西。</p>
          </div>

          <div className="cr-block cr-thanks">
            <p className="pixel">辛苦一年，给自己加个鸡腿。</p>
            <p>希望这一年，你收获了自己的新绝活，<br />也认识了更多能一起接着造的朋友。</p>
          </div>

          <div className="cr-block cr-final">
            <p className="pixel cr-2027">2027，AI 绝活大会继续陪伴。</p>
          </div>

          <div className="cr-roll">
            <p><span>豆包工作</span> × <span>AI 绝活大会</span></p>
            <p>全程由豆包工作提供创作支持</p>
            <p>现场影像 · 来自 1228 的每一个你</p>
            <p>BGM · 《这年绝活同行》</p>
            <p className="cr-fin pixel">— 完 —</p>
          </div>
        </div>
      </div>
      <button type="button" className="cinema-replay pixel" onClick={replay} aria-label="重播片尾字幕">重播片尾 ↺</button>
    </div>
  );
}
