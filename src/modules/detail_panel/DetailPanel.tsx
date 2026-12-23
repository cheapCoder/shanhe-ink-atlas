import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import BattleCard from '@/modules/battle_map/BattleCard';
import ScrollPanel from '@/modules/common/ScrollPanel';
import CountryCard from '@/modules/territory/CountryCard';
import { useNarrow } from '@/modules/common/useNarrow';
import EventCard from './EventCard';
import FigureCard from './FigureCard';

// 右侧挂轴：按模式展示大事、人物、战役或疆域详情
export default function DetailPanel() {
  const mode = useAtlas((s) => s.mode);
  const eventId = useAtlas((s) => s.eventId);
  const figureId = useAtlas((s) => s.figureId);
  const lineageId = useAtlas((s) => s.lineageId);
  const battleId = useAtlas((s) => s.battleId);
  const narrow = useNarrow();
  const { openEvent, openFigure, openLineage, openBattle } = useAtlas.getState();

  const figure = mode === 'figure' && figureId ? FIGURE_BY_ID.get(figureId) : null;
  const lineage = mode === 'territory' && lineageId ? LINEAGE_BY_ID.get(lineageId) : null;
  const battle = mode === 'battle' && battleId ? BATTLE_BY_ID.get(battleId) : null;
  const event = !figure && !lineage && !battle && eventId ? EVENT_BY_ID.get(eventId) : null;

  if (figure) {
    return (
      <ScrollPanel key={figure.id} side="right" label={tx(figure.name)} onClose={() => openFigure(null)} holdWhileReading>
        <FigureCard figure={figure} />
      </ScrollPanel>
    );
  }
  if (battle) {
    return (
      <ScrollPanel key={battle.id} side="right" label={tx(battle.name)} onClose={() => openBattle(null)} holdWhileReading>
        <BattleCard battle={battle} />
      </ScrollPanel>
    );
  }
  if (lineage) {
    return (
      <ScrollPanel key={lineage.id} side="right" label={tx(lineage.name)} onClose={() => openLineage(null)}>
        <CountryCard lineage={lineage} />
      </ScrollPanel>
    );
  }
  if (event) {
    return (
      <ScrollPanel key={event.id} side="right" label={tx(event.title)} onClose={() => openEvent(null)} holdWhileReading>
        <EventCard event={event} />
      </ScrollPanel>
    );
  }
  // 窄屏下两侧挂轴叠在同一处，提示面板会盖住左侧列表，因此不显示
  if (narrow) return null;
  const hint = mode === 'figure' ? t('panel_hint_figure') : mode === 'territory' ? t('panel_hint_country') : mode === 'battle' ? t('panel_hint_battle') : null;
  return hint ? (
    <ScrollPanel side="right" label={t('panel_close')}>
      <p className="detail-hint">{hint}</p>
    </ScrollPanel>
  ) : null;
}
