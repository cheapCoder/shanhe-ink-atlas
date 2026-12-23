import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { isNarrow, useNarrow } from '@/modules/common/useNarrow';
import { getMapEngine } from './mapBus';
import { useEngine } from './useMapState';

// 底部时间轴的高度；窄屏下挂轴改作底部面板，压在时间轴上方、占去 46% 的屏高（见 panels.css）
const TIMELINE_H = 150;
const NARROW_PANEL = 0.46;
// 窄屏顶部的模式标签与纪年占去的高度
const NARROW_TOP = 130;

// 按当前模式与选中项算出镜头取景要避开的区域，并立即交给地图引擎。
// 镜头飞行的倍数在起飞时按取景区域算定，所以选中条目后、发起飞行之前要先同步一次（如打开分享链接时）
export function syncPanelPadding() {
  const engine = getMapEngine();
  if (!engine) return;
  const s = useAtlas.getState();
  const listOpen = s.mode !== 'overview' && s.panelOpen;
  if (isNarrow()) {
    // 窄屏不显示“请在左侧选择”的提示面板：只有列表展开或已选中条目时才有面板。
    // 没有面板时沿用原来的取景（含开场的全图视野），有面板时才把取景压进面板与顶栏之间
    const selected = s.mode === 'figure' ? s.figureId : s.mode === 'battle' ? s.battleId : s.mode === 'territory' ? s.lineageId : null;
    const covered = listOpen || !!selected || !!s.eventId;
    if (!covered) engine.setPadding({ left: 0, right: 0, top: 70, bottom: TIMELINE_H });
    else engine.setPadding({ left: 0, right: 0, top: NARROW_TOP, bottom: Math.round(TIMELINE_H + window.innerHeight * NARROW_PANEL) });
    return;
  }
  const detailOpen = s.mode === 'figure' || s.mode === 'territory' || s.mode === 'battle' || !!s.eventId;
  engine.setPadding({ left: listOpen ? 430 : 0, right: detailOpen ? 430 : 0, top: 70, bottom: TIMELINE_H });
}

// 两侧挂轴展开时，镜头取景避开被遮挡的区域；窄屏下避开底部面板，把取景放在面板以上的地图里
export function usePanelPadding() {
  const engine = useEngine();
  const mode = useAtlas((s) => s.mode);
  const panelOpen = useAtlas((s) => s.panelOpen);
  const eventId = useAtlas((s) => s.eventId);
  const selected = useAtlas((s) => (s.mode === 'figure' ? s.figureId : s.mode === 'battle' ? s.battleId : s.mode === 'territory' ? s.lineageId : null));
  const narrow = useNarrow();
  useEffect(() => {
    if (engine) syncPanelPadding();
  }, [engine, mode, panelOpen, eventId, selected, narrow]);
}
