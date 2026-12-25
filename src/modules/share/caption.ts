// 画片的题记：随当前画面取大事、人物、战役、国家、名城、古道或某一年的标题与说明
import type { City, Corridor, Figure, HistoryEvent, Text } from '@/types';
import { getLang, t, tx } from '@/locale';
import { approxText } from '@/utils/yearText';
import { useAtlas, YEAR_MAX } from '@/store/useAtlas';
import { EVENTS, EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { BATTLE_BY_ID } from '@/data/battles';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { CITY_BY_ID, cityNameAt } from '@/data/cities';
import { CORRIDOR_BY_ID } from '@/data/corridors';
import { eraAt, periodAt } from '@/data/chronology';
import { TOUR_BY_ID } from '@/data/tours';
import { project } from '@/modules/map_view/engine/projection';
import { getMapEngine } from '@/modules/map_view/mapBus';
import type { FxPainter } from '@/modules/map_view/engine/MapEngine';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { makeRoutePainter } from '@/modules/figure_route/routePainter';
import { routeLegs } from '@/modules/figure_route/geometry';
import { makeBattlePainter } from '@/modules/battle_map/battlePainter';
import { phaseFocus } from '@/modules/battle_map/geometry';
import { areaSeries, lineageSpan } from '@/modules/territory/lineage';
import { formatSpan } from '@/modules/places/goPlace';
import { makePlacesPainter } from '@/modules/places/placesPainter';
import { yearToT } from '@/modules/time_line/timeScale';
import { formatArea, formatDated, formatLife, formatRange, formatWhen, formatYear, formatYearShort } from '@/utils/year';
import type { Link } from './urlState';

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

const ofEvent = (e: HistoryEvent): Caption => ({
  glyph: t(CATEGORY_BY_ID.get(e.category)!.glyph),
  title: tx(e.title),
  line: join(formatWhen(e), tx(e.place)),
  body: text(e.summary),
});

const ofFigure = (f: Figure): Caption => ({ glyph: t('find_glyph_figure'), title: tx(f.name), line: join(formatLife(f), tx(f.title)), body: text(f.summary) });

const ofCity = (c: City, year: number): Caption => ({ glyph: t('city_glyph'), title: tx(cityNameAt(c, year)), line: `${t('city_founded')} ${approxText(c.approx, getLang())}${formatYear(c.founded)}`, body: text(c.summary) });

const ofCorridor = (c: Corridor): Caption => ({ glyph: t(`corridor_glyph_${c.kind}`), title: tx(c.name), line: `${approxText(c.approx, getLang())}${formatSpan(c.from, c.to)}`, body: text(c.summary) });

// 链接所指的条目：展卷之前先告诉读者将去往哪里
export function captionOf(link: Readonly<Link>): Caption | null {
  if (link.quiz) return { glyph: t('quiz_glyph'), title: t('quiz_title'), line: t('quiz_line'), body: t('quiz_body') };
  const city = link.city && CITY_BY_ID.get(link.city);
  if (city) return ofCity(city, link.year ?? YEAR_MAX);
  const corridor = link.corridor && CORRIDOR_BY_ID.get(link.corridor);
  if (corridor) return ofCorridor(corridor);
  const figure = link.figure && FIGURE_BY_ID.get(link.figure);
  if (figure) return ofFigure(figure);
  const battle = link.battle && BATTLE_BY_ID.get(link.battle);
  if (battle) return { glyph: t('find_glyph_battle'), title: tx(battle.name), line: join(formatRange(battle.from, battle.to), tx(battle.place)), body: text(battle.summary) };
  const lineage = link.lineage && LINEAGE_BY_ID.get(link.lineage);
  if (lineage) {
    const [from, to] = lineageSpan(lineage);
    return { glyph: t('find_glyph_nation'), title: tx(lineage.name), line: `${formatYear(from)} — ${to >= 2000 ? t('country_now') : formatYear(to)}`, body: [...new Set(lineage.members.map((m) => tx(m.label)))].join(getLang() === 'zh' ? '、' : ', ') };
  }
  const event = link.event && EVENT_BY_ID.get(link.event);
  if (event) return ofEvent(event);
  const tour = link.route?.startsWith('t:') && TOUR_BY_ID.get(link.route.slice(2));
  if (tour) return { glyph: tour.glyph, title: tx(tour.name), line: tx(tour.note), body: tour.events.map((id) => text(EVENT_BY_ID.get(id)?.title)).join(getLang() === 'zh' ? '、' : ' · ') };
  return null;
}

const boxOf = (pts: [number, number][]): [number, number, number, number] => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

export function currentScene(): Scene {
  const s = useAtlas.getState();
  const engine = getMapEngine();
  const bare = { box: null, painters: [], mark: null };

  const city = s.cityId ? CITY_BY_ID.get(s.cityId) : null;
  if (city) return { ...bare, ...ofCity(city, Math.round(s.year)), mark: { at: project(city.coord), name: tx(cityNameAt(city, Math.round(s.year))) } };

  const corridor = s.corridorId ? CORRIDOR_BY_ID.get(s.corridorId) : null;
  if (corridor) return { ...ofCorridor(corridor), box: boxOf(corridor.paths.flat().map(project)), painters: [makePlacesPainter({ cities: false, corridors: false, zoom: () => 1 })], mark: null };

  const figure = s.mode === 'figure' && s.figureId ? FIGURE_BY_ID.get(s.figureId) : null;
  if (figure) {
    const pts = routeLegs(figure).flatMap((l) => l.parts.flat());
    return {
      ...ofFigure(figure),
      box: boxOf(pts.length ? pts : figure.route.map((w) => project(w.coord))),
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
  if (event) return { ...bare, ...ofEvent(event), mark: { at: project(event.coord), name: tx(event.title) } };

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
