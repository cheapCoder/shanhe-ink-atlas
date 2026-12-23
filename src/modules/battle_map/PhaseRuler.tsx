import { tx } from '@/locale';
import type { Battle, BattlePhase } from '@/types';
import { formatMonth, formatYearShort } from '@/utils/year';
import { goToPhase } from './framing';
import './battle.css';

// 阶段在时间上的位置（以年计）：有日期的落到月、日，没有日期的落在年中
function when(p: BattlePhase): number {
  const m = p.date?.match(/^-?\d+-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return p.year + 0.5;
  return p.year + (Number(m[1]) - 1) / 12 + (m[2] ? (Number(m[2]) - 1) / 365 : 1 / 24);
}

// 阶段时间标尺：按真实日期把各阶段排在一条细轴上，看得出战事的疏密；点选即跳到该阶段
export default function PhaseRuler({ battle, current }: { battle: Battle; current: number }) {
  const at = battle.phases.map(when);
  const lo = Math.min(battle.from, ...at.map(Math.floor));
  const hi = Math.max(battle.to + 1, ...at.map((x) => Math.floor(x) + 1));
  const span = Math.max(1e-6, hi - lo);
  // 同一位置的阶段（如同年无日期）稍稍错开，免得叠在一起
  const pos = at.map((x) => ((x - lo) / span) * 100);
  for (let i = 1; i < pos.length; i++) if (pos[i] - pos[i - 1] < 2.2) pos[i] = Math.min(100, pos[i - 1] + 2.2);
  const years = hi - lo;
  const ticks = years <= 12 ? Array.from({ length: years + 1 }, (_, i) => lo + i) : [lo, hi];
  return (
    <div className="phase-ruler" aria-hidden="true">
      <div className="phase-ruler__axis">
        {ticks.map((y) => (
          <span key={y} className="phase-ruler__tick" style={{ left: `${((y - lo) / span) * 100}%` }}>
            {(years <= 6 || y === lo || y === hi) && <em className="latin">{formatYearShort(y === 0 ? 1 : y)}</em>}
          </span>
        ))}
        {battle.phases.map((p, i) => (
          <button
            key={i}
            tabIndex={-1}
            className={`phase-ruler__dot${i === current ? ' is-current' : ''}${i < current ? ' is-past' : ''}`}
            style={{ left: `${pos[i]}%` }}
            title={`${formatMonth(p.year, p.date)} · ${tx(p.title)}`}
            onClick={() => goToPhase(battle, i)}
          />
        ))}
      </div>
    </div>
  );
}
