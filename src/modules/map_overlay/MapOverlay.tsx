import { useShallow } from 'zustand/react/shallow';
import type { HistoryEvent } from '@/types';
import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { project } from '@/modules/map_view/engine/projection';
import { yearToT } from '@/modules/time_line/timeScale';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { presentEvent } from '@/modules/playback/usePlayback';
import { routeHead } from '@/modules/figure_route/routePainter';
import { BATTLE_BY_ID } from '@/data/battles';
import BattleSites from '@/modules/battle_map/BattleSites';
import { formatYearShort } from '@/utils/year';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import Anchor from './Anchor';
import './mapOverlay.css';

// 时间轴上相距多远的大事会出现在地图上（卷面比例）
const WINDOW = 0.013;

const EVENT_T = new Map(EVENTS.map((e) => [e.id, yearToT(e.year)]));

// 同时浮现的印记不宜过多：按重要度与时间远近取前几则
const MAX_MARKERS = 9;

function Marker({ e, active, fade }: { e: HistoryEvent; active: boolean; fade: number }) {
  const cat = CATEGORY_BY_ID.get(e.category);
  return (
    <Anchor at={project(e.coord)} className={`event-marker is-${e.importance}${active ? ' is-active' : ''}`} opacity={active ? 1 : fade}>
      {active && <span className="event-marker__ripple" />}
      {active && (
        <span className="event-marker__sprite">
          <InkSprite kind={e.sprite} size={118} />
        </span>
      )}
      <button className="event-marker__seal seal" onClick={() => presentEvent(e, false)} aria-label={tx(e.title)}>
        {cat && t(cat.glyph)}
      </button>
      <span className="event-marker__label">{tx(e.title)}</span>
    </Anchor>
  );
}

// 地图浮层：随时间浮现的大事印记、当前事件的动画精灵、人物路线上的行进精灵与站点题签、战役的战地纪事
export default function MapOverlay() {
  const { year, mode, eventId, figureId, routeStep, battleId } = useAtlas(
    useShallow((s) => ({ year: s.year, mode: s.mode, eventId: s.eventId, figureId: s.figureId, routeStep: s.routeStep, battleId: s.battleId })),
  );
  const now = yearToT(year);
  const browsing = mode === 'overview' || mode === 'events';
  const figure = mode === 'figure' && figureId ? FIGURE_BY_ID.get(figureId) : null;
  const battle = mode === 'battle' && battleId ? BATTLE_BY_ID.get(battleId) : null;

  const markers = browsing
    ? EVENTS.flatMap((e) => {
        const d = Math.abs(EVENT_T.get(e.id)! - now);
        const active = e.id === eventId;
        if (!active && d > WINDOW) return [];
        return [{ e, active, fade: Math.max(0.15, 1 - d / WINDOW), rank: (active ? 10 : 0) + e.importance - d / WINDOW }];
      })
        .sort((a, b) => b.rank - a.rank)
        .slice(0, MAX_MARKERS)
    : [];

  const head = figure ? routeHead(figure, routeStep) : null;
  const flip = head ? Math.abs(head.angle) > Math.PI / 2 : false;
  // 停在站点上时，在行进精灵旁题一行“年份 · 所为何事”
  const at = figure ? Math.round(routeStep) : 0;
  const station = figure && Math.abs(routeStep - at) < 1e-3 ? figure.route[at] : null;

  return (
    <div className="map-overlay">
      {markers.map((m) => (
        <Marker key={m.e.id} e={m.e} active={m.active} fade={m.fade} />
      ))}
      {battle && <BattleSites battle={battle} />}
      {figure && head && (
        <Anchor at={head.p} className="route-head">
          {station && <i key={`ring-${at}`} className="route-head__ring" />}
          <span style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
            <InkSprite kind={figure.sprite} size={74} />
          </span>
          {station && (
            <p key={at} className="route-head__caption">
              <b className="latin">{formatYearShort(station.year)}</b>
              {tx(station.note)}
            </p>
          )}
        </Anchor>
      )}
    </div>
  );
}
