// 画片的题记：随当前画面取大事、人物、战役、国家或某一年的标题与说明
import type { Text } from '@/types';
import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS, EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { BATTLE_BY_ID } from '@/data/battles';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { eraAt, periodAt } from '@/data/chronology';
import { project } from '@/modules/map_view/engine/projection';
import { getMapEngine } from '@/modules/map_view/mapBus';
import type { FxPainter } from '@/modules/map_view/engine/MapEngine';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { makeRoutePainter } from '@/modules/figure_route/routePainter';
import { routeLegs } from '@/modules/figure_route/geometry';
import { makeBattlePainter } from '@/modules/battle_map/battlePainter';
import { phaseFocus } from '@/modules/battle_map/geometry';
import { areaSeries } from '@/modules/territory/lineage';
import { yearToT } from '@/modules/time_line/timeScale';
import { formatArea, formatDated, formatRange, formatYear, formatYearShort } from '@/utils/year';

export interface Caption {
  glyph: string;
  title: string;
  // 标题下的一行：年代 · 地点或身份
  line: string;
  body: string;
}

export interface Scene extends Caption {
  // 地图要框住的范围；省略则沿用眼前的取景
  box: [number, number, number, number] | null;
  painters: FxPainter[];
  // 需在地图上落印题名的地点
  mark: { at: [number, number]; name: string } | null;
}

const join = (...parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(' · ');
const text = (x: Text | undefined) => (x ? tx(x) : '');

export function currentScene(): Scene {
  const s = useAtlas.getState();
  const engine = getMapEngine();
  const bare = { box: null, painters: [], mark: null };

  const figure = s.mode === 'figure' && s.figureId ? FIGURE_BY_ID.get(s.figureId) : null;
  if (figure) {
    const pts = routeLegs(figure).flatMap((l) => l.parts.flat());
    const all = pts.length ? pts : figure.route.map((w) => project(w.coord));
    const xs = all.map((p) => p[0]);
    const ys = all.map((p) => p[1]);
    return {
      glyph: t('find_glyph_figure'),
      title: tx(figure.name),
      line: join(formatRange(figure.birth, figure.death), tx(figure.title)),
      body: text(figure.summary),
      box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
      painters: [makeRoutePainter(figure, () => figure.route.length - 1)],
      mark: null,
    };
  }

  const battle = s.mode === 'battle' && s.battleId ? BATTLE_BY_ID.get(s.battleId) : null;
  if (battle) {
    const phase = battle.phases[Math.round(s.battleStep)];
    return {
      glyph: t('find_glyph_battle'),
      title: tx(battle.name),
      line: join(formatDated(phase.year, phase.date), tx(phase.title)),
      body: text(phase.detail),
      box: phaseFocus(battle, Math.round(s.battleStep)),
      painters: [makeBattlePainter(battle)],
      mark: null,
    };
  }

  const lineage = s.mode === 'territory' && s.lineageId ? LINEAGE_BY_ID.get(s.lineageId) : null;
  if (lineage) {
    const year = Math.round(s.year);
    const snap = engine?.snapshot?.meta.year;
    const area = engine && snap !== undefined ? areaSeries(lineage, engine.store.areas, [snap])[0] : undefined;
    const period = periodAt(lineage.id, year);
    const events = EVENTS.filter((e) => e.lineage === lineage.id && period && e.year >= period.from && e.year <= period.to);
    return {
      ...bare,
      glyph: t('find_glyph_nation'),
      title: join(tx(lineage.name), period && tx(period.name)),
      line: join(formatYear(year), period && formatRange(period.from, period.to), area && `${formatArea(area.core)} ${t('country_unit')}`),
      body: list(events, year),
      box: engine?.highlightBounds() ?? null,
    };
  }

  const event = s.eventId ? EVENT_BY_ID.get(s.eventId) : null;
  if (event) {
    return {
      ...bare,
      glyph: t(CATEGORY_BY_ID.get(event.category)!.glyph),
      title: tx(event.title),
      line: join(event.date ? formatDated(event.year, event.date) : formatRange(event.year, event.endYear), tx(event.place)),
      body: text(event.summary),
      mark: { at: project(event.coord), name: tx(event.title) },
    };
  }

  const year = Math.round(s.year);
  return { ...bare, glyph: t('find_glyph_year'), title: formatYear(year), line: join(t('share_overview'), tx(eraAt(year).name)), body: list(EVENTS, year) };
}

// 没有专门说明的画面，题上年代最近的几则大事
function list(events: typeof EVENTS, year: number): string {
  const at = yearToT(year);
  return [...events]
    .sort((a, b) => Math.abs(yearToT(a.year) - at) - a.importance * 0.004 - (Math.abs(yearToT(b.year) - at) - b.importance * 0.004))
    .slice(0, 4)
    .sort((a, b) => a.year - b.year)
    .map((e) => `${formatYearShort(e.year)}  ${tx(e.title)}`)
    .join('\n');
}
