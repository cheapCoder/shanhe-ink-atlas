// 战役的镜头与跳转：取景框住某一阶段（连同前一阶段的战线），或整场战役的范围
import type { Battle } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { syncPanelPadding } from '@/modules/map_view/usePanelPadding';
import { battleBox, phaseFocus } from './geometry';

// 战场往往只有几百公里见方，允许比人物路线放得更近
const MAX_ZOOM = 28;

export function framePhase(battle: Battle, index: number, duration = 1500) {
  syncPanelPadding();
  const box = phaseFocus(battle, index);
  if (box) getMapEngine()?.flyToBox(box, MAX_ZOOM, duration);
}

export function frameBattle(battle: Battle, duration = 1600) {
  syncPanelPadding();
  const box = battleBox(battle);
  if (box) getMapEngine()?.flyToBox(box, MAX_ZOOM, duration);
}

// 停到某一阶段：年份随之切换，镜头框住这一阶段
export function goToPhase(battle: Battle, index: number) {
  const s = useAtlas.getState();
  const at = Math.min(battle.phases.length - 1, Math.max(0, index));
  s.setPlaying(false);
  s.setBattleStep(at);
  s.setYear(battle.phases[at].year);
  framePhase(battle, at);
}

// 选中一场战役：从第一阶段开始
export function openBattleAt(battle: Battle, index = 0) {
  const s = useAtlas.getState();
  const at = Math.min(battle.phases.length - 1, Math.max(0, index));
  s.openBattle(battle.id);
  s.setBattleStep(at);
  s.setYear(battle.phases[at].year);
  framePhase(battle, at, 1700);
}
