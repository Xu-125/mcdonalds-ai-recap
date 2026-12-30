import type { CSSProperties } from 'react';

const VOTES = [
  { rank: '01', title: '《一织到底》', team: '第 10 组', votes: 14, top: true },
  { rank: '02', title: '《豆姐星球》', team: '国王与王后组', votes: 12 },
  { rank: '02', title: '《偷啃羊毛》', team: '第 05 组', votes: 12 },
  { rank: '04', title: '《谁是卧底·找羊版》', team: '第 08 组', votes: 9 },
  { rank: '05', title: '《咩有加班》', team: '第 02 组', votes: 7 },
  { rank: '05', title: '《豆包工作羊跳一跳》', team: '第 06 组', votes: 7 },
];

const MAX_VOTES = 14;

export default function VoteChart() {
  return (
    <div className="vote-chart reveal">
      <div className="vote-chart-head">
        <span className="pixel">现场得票</span>
        <span>11 组 · 3 分钟路演 · 举鸡腿牌投票</span>
      </div>
      <div className="vote-chart-rows">
        {VOTES.map((v, i) => (
          <div
            className={`vote-row ${v.top ? 'is-top' : ''}`}
            key={`${v.rank}-${v.title}`}
            style={{ '--d': `${i * 90}ms` } as CSSProperties}
          >
            <span className="vote-rank pixel">{v.rank}</span>
            <div className="vote-meta">
              <strong>{v.title}</strong>
              <span>{v.team}</span>
            </div>
            <div className="vote-track" aria-hidden="true">
              <span className="vote-fill" style={{ width: `${(v.votes / MAX_VOTES) * 100}%` }} />
            </div>
            <span className="vote-count pixel">{v.votes}<em>票</em></span>
          </div>
        ))}
      </div>
    </div>
  );
}
