import { useMemo } from 'react';
import { geoDistance } from 'd3-geo';
import type { HistoryEvent } from '@/types';
import { t, tx } from '@/locale';
import { EVENTS } from '@/data/events';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { presentEvent } from '@/modules/playback/usePlayback';
import { yearToT } from '@/modules/time_line/timeScale';
import { formatYearShort } from '@/utils/year';

// 时间轴上相隔不超过这么远算“同一时期”，地面上相隔不少于这么远（弧度，约 2500 公里）算“别处”
const NEAR_IN_TIME = 0.022;
const FAR_IN_SPACE = 0.4;
const COUNT = 4;

function pick(event: HistoryEvent): HistoryEvent[] {
  const at = yearToT(event.year);
  const gap = (e: HistoryEvent) => Math.abs(yearToT(e.year) - at);
  const out: HistoryEvent[] = [];
  const pool = EVENTS.filter((e) => e.id !== event.id && gap(e) < NEAR_IN_TIME).sort((a, b) => gap(a) - gap(b) - (a.importance - b.importance) * NEAR_IN_TIME * 0.22);
  for (const e of pool) {
    if ([event, ...out].every((o) => geoDistance(o.coord, e.coord) > FAR_IN_SPACE)) out.push(e);
    if (out.length === COUNT) break;
  }
  return out.sort((a, b) => a.year - b.year);
}

// 同一时期的世界：与当前大事年代相近、地点相远的几则大事，点选即前往
export default function Meanwhile({ event }: { event: HistoryEvent }) {
  const list = useMemo(() => pick(event), [event]);
  if (!list.length) return null;
  return (
    <>
      <h3 className="panel-section">{t('panel_meanwhile')}</h3>
      <ul className="meanwhile">
        {list.map((e) => {
          const cat = CATEGORY_BY_ID.get(e.category);
          return (
            <li key={e.id}>
              <button onClick={() => presentEvent(e, false)}>
                <i className="seal">{cat && t(cat.glyph)}</i>
                <b className="latin">{formatYearShort(e.year)}</b>
                <span>{tx(e.title)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
