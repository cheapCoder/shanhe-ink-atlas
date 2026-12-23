// 战役的镜头与跳转：取景框住某一阶段（连同前一阶段的战线），或整场战役的范围
import type { Battle } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { syncPanelPadding } from '@/modules/map_view/usePanelPadding';
import { battleBox, phaseFocus } from './geometry';

// 战场往往只有几百公里见方，允许比人物路线放得更近
const MAX_ZOOM = 28;
// 取景范围的下限（基准平面单位，约合 3 个经度）：只有一两处纪事的阶段也留出周边的山川城镇作参照
const MIN_SPAN = 16;

function widen(box: [number, number, number, number]): [number, number, number, number] {
  const [x0, y0, x1, y1] = box;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const w = Math.max(MIN_SPAN, x1 - x0) / 2;
  const h = Math.max(MIN_SPAN * 0.6, y1 - y0) / 2;
  return [cx - w, cy - h, cx + w, cy + h];
}

export function framePhase(battle: Battle, index: number, duration = 1500) {
  syncPanelPadding();
  const box = phaseFocus(battle, index);
  if (box) getMapEngine()?.flyToBox(widen(box), MAX_ZOOM, duration);
}

export function frameBattle(battle: Battle, duration = 1600) {
  syncPanelPadding();
  const box = battleBox(battle);
  if (box) getMapEngine()?.flyToBox(widen(box), MAX_ZOOM, duration);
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
