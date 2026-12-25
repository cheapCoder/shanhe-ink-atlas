import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import type { HistoryEvent } from '@/types';
import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { project, type Box } from '@/modules/map_view/engine/projection';
import { insets } from '@/modules/map_view/panelInsets';
import { useEngine, useRestView } from '@/modules/map_view/useMapState';
import { yearToT } from '@/modules/time_line/timeScale';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { presentEvent } from '@/modules/playback/usePlayback';
import { routeHead } from '@/modules/figure_route/routePainter';
import { vehicleAt } from '@/modules/figure_route/vehicle';
import { BATTLE_BY_ID } from '@/data/battles';
import { avoidMarks } from '@/modules/places/placesPainter';
import BattleSites from '@/modules/battle_map/BattleSites';
import { formatYearShort } from '@/utils/year';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import Anchor from './Anchor';
import './mapOverlay.css';

// 时间轴上相距多远的大事会出现在地图上（卷面比例）
const WINDOW = 0.013;

const EVENT_T = new Map(EVENTS.map((e) => [e.id, yearToT(e.year)]));

// 行进题注右侧至少要留出的宽度
const CAPTION_ROOM = 230;

// 同时浮现的印记不宜过多：按重要度与时间远近取前几则
const MAX_MARKERS = 9;

// 题签的大致占地（像素）：印章左缘到题签末字
const labelBox = (e: HistoryEvent, active: boolean): [number, number] => {
  const wide = [...tx(e.title)].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 16 : 7.6), 0);
  return [24 + wide * (active ? 1.25 : 1), active ? 32 : 24];
};

// 相邻的大事题签会互相压住：按重要度依次落笔，与先落的印章、题签相碰的只留印章，悬停时才现出题签
function crowded(list: { e: HistoryEvent; active: boolean }[], k: number): Set<string> {
  const taken: [x: number, y: number, w: number, h: number][] = [];
  const hit = (x: number, y: number, w: number, h: number) => taken.some(([a, b, c, d]) => x < a + c && a < x + w && y < b + d && b < y + h);
  const out = new Set<string>();
  for (const { e, active } of list) {
    const [x, y] = project(e.coord).map((v) => v * k);
    const [w, h] = labelBox(e, active);
    const labelled = active || e.importance === 3;
    if (labelled && hit(x - 12, y - h / 2, w, h)) out.add(e.id);
    taken.push(labelled && !out.has(e.id) ? [x - 12, y - h / 2, w, h] : [x - 12, y - 12, 24, 24]);
  }
  return out;
}

function Marker({ e, active, fade, quiet }: { e: HistoryEvent; active: boolean; fade: number; quiet: boolean }) {
  const cat = CATEGORY_BY_ID.get(e.category);
  return (
    <Anchor at={project(e.coord)} className={`event-marker is-${e.importance}${active ? ' is-active' : ''}${quiet ? ' is-quiet' : ''}`} opacity={active ? 1 : fade}>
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

  const view = useRestView();
  const quiet = crowded(markers, view?.k ?? 1);

  // 名城的题名让开这些印章与题签
  const engine = useEngine();
  const marks = markers.map(({ e, active }) => {
    const [w, h] = labelBox(e, active);
    const labelled = active || (e.importance === 3 && !quiet.has(e.id));
    return { at: project(e.coord), box: (labelled ? [-12, -h / 2, w - 12, h / 2] : [-12, -12, 12, 12]) as Box };
  });
  const marksKey = marks.map((m) => [...m.at, ...m.box].join()).join('|');
  useEffect(() => {
    avoidMarks(marks);
    engine?.kick();
  }, [engine, marksKey]);

  const head = figure ? routeHead(figure, routeStep) : null;
  // 题注默认写在右侧；右边让挂轴或屏幕挡住、左边又更宽裕时，改写到左侧
  const roomRight = head && view ? view.width - insets().right - (head.p[0] * view.k + view.x) : Infinity;
  const roomLeft = head && view ? head.p[0] * view.k + view.x - insets().left : 0;
  const captionLeft = roomRight < CAPTION_ROOM && roomLeft > roomRight;
  const flip = head ? Math.abs(head.angle) > Math.PI / 2 : false;
  // 停在站点上时，在行进精灵旁题一行“年份 · 所为何事”
  const at = figure ? Math.round(routeStep) : 0;
  const station = figure && Math.abs(routeStep - at) < 1e-3 ? figure.route[at] : null;
  const sprite = figure && vehicleAt(figure, routeStep);

  return (
    <div className="map-overlay">
      {markers.map((m) => (
        <Marker key={m.e.id} e={m.e} active={m.active} fade={m.fade} quiet={quiet.has(m.e.id)} />
      ))}
      {battle && <BattleSites battle={battle} />}
      {head && sprite && (
        <Anchor at={head.p} className="route-head">
          {station && <i key={`ring-${at}`} className="route-head__ring" />}
          <span style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
            <InkSprite kind={sprite} size={74} />
          </span>
          {station && (
            <p key={at} className={`route-head__caption${captionLeft ? ' is-left' : ''}`}>
              <b className="latin">{formatYearShort(station.year)}</b>
              {tx(station.note)}
            </p>
          )}
        </Anchor>
      )}
    </div>
  );
}
