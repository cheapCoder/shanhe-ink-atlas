import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { useLocale } from '@/locale';
import { BATTLE_BY_ID, battlesOfEvent } from '@/data/battles';
import { EVENT_BY_ID } from '@/data/events';
import { useEngine } from '@/modules/map_view/useMapState';
import { project } from '@/modules/map_view/engine/projection';
import { makeAmbientPainter, makeBattlePainter } from './battlePainter';

// 战役模式下把战线画笔挂到地图特效层；画面只在战役进度变化或镜头移动时重绘。
// 纵览与纪事中讲到与战役有关的大事时，另挂一支淡笔，画出那一阶段的战线与攻势
export function useBattlePainter() {
  const engine = useEngine();
  const mode = useAtlas((s) => s.mode);
  const battleId = useAtlas((s) => s.battleId);
  const eventId = useAtlas((s) => s.eventId);
  const lang = useLocale((s) => s.lang);
  useEffect(() => {
    if (!engine || !eventId || (mode !== 'overview' && mode !== 'events')) return;
    const link = battlesOfEvent(eventId)[0];
    const event = EVENT_BY_ID.get(eventId);
    if (!link || !event) return;
    // 大事是某阶段的战地纪事时取那一阶段；是整场战役时取年份最近的阶段
    const phases = link.battle.phases;
    const index = link.phase > 0 ? link.phase : phases.reduce((best, p, i) => (Math.abs(p.year - event.year) < Math.abs(phases[best].year - event.year) ? i : best), 0);
    return engine.addPainter(makeAmbientPainter(link.battle, index, project(event.coord)));
  }, [engine, mode, eventId, lang]);
  useEffect(() => {
    const battle = mode === 'battle' && battleId ? BATTLE_BY_ID.get(battleId) : null;
    if (!engine || !battle) return;
    const remove = engine.addPainter(makeBattlePainter(battle));
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.battleStep !== prev.battleStep) engine.kick();
    });
    return () => {
      remove();
      unsub();
    };
  }, [engine, mode, battleId, lang]);
}
