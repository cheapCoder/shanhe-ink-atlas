import { t, tx } from '@/locale';
import type { Battle } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { project, type View } from '@/modules/map_view/engine/projection';
import { presentEvent } from '@/modules/playback/usePlayback';
import { formatDated } from '@/utils/year';
import { SITE_KINDS, sideClass } from './sites';
import './battle.css';

const toScreen = (v: View, p: [number, number]) => [p[0] * v.k + v.x, p[1] * v.k + v.y];

// 地图上的战地纪事：停在某一阶段时，这一阶段的各处战事以小印标出，题写地名；
// 点开一处，旁边展开日期与经过，关联大事的可一键跳到纪事
export default function BattleSites({ battle, view }: { battle: Battle; view: View }) {
  const step = useAtlas((s) => s.battleStep);
  const focus = useAtlas((s) => s.siteFocus);
  const { setSiteFocus, setMode } = useAtlas.getState();
  const at = Math.round(step);
  if (Math.abs(step - at) > 1e-3) return null;
  const sites = battle.phases[at]?.sites ?? [];
  return (
    <>
      {sites.map((s, i) => {
        const [x, y] = toScreen(view, project(s.coord));
        if (x < -60 || y < -60 || x > view.width + 60 || y > view.height + 60) return null;
        const kind = SITE_KINDS[s.kind];
        const open = focus === i;
        const event = s.event ? EVENT_BY_ID.get(s.event) : undefined;
        // 靠右边缘的纪事把题签放到左侧，免得被挂轴遮住
        const flip = x > view.width * 0.62;
        return (
          <div key={`${at}-${i}`} className={`battle-site${open ? ' is-open' : ''}${flip ? ' is-flip' : ''}`} style={{ transform: `translate(${x}px, ${y}px)` }}>
            <button className={`battle-site__seal seal ${sideClass(s.side)}`} onClick={() => setSiteFocus(open ? null : i)} aria-label={`${t(kind.key)}: ${tx(s.name)}`} aria-expanded={open}>
              {kind.glyph}
            </button>
            {!open && <span className="battle-site__label">{tx(s.name)}</span>}
            {open && (
              <div className="battle-site__card">
                <b>{tx(s.name)}</b>
                {s.date && <em className="latin">{formatDated(parseInt(s.date, 10), s.date)}</em>}
                <p>{tx(s.note)}</p>
                {event && (
                  <button
                    className="chip"
                    onClick={() => {
                      setMode('events');
                      presentEvent(event, false);
                    }}
                  >
                    <i className="seal station__seal">事</i>
                    {tx(event.title)}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
