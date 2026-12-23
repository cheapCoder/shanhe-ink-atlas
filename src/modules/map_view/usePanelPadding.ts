import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { useNarrow } from '@/modules/common/useNarrow';
import { useEngine } from './useMapState';

// 底部时间轴的高度；窄屏下挂轴改作底部面板，压在时间轴上方、占去 46% 的屏高（见 panels.css）
const TIMELINE_H = 150;
const NARROW_PANEL = 0.46;
// 窄屏顶部的模式标签与纪年占去的高度
const NARROW_TOP = 130;

// 两侧挂轴展开时，镜头取景避开被遮挡的区域；窄屏下避开底部面板，把取景放在面板以上的地图里
export function usePanelPadding() {
  const engine = useEngine();
  const mode = useAtlas((s) => s.mode);
  const panelOpen = useAtlas((s) => s.panelOpen);
  const eventId = useAtlas((s) => s.eventId);
  const selected = useAtlas((s) => (s.mode === 'figure' ? s.figureId : s.mode === 'battle' ? s.battleId : s.mode === 'territory' ? s.lineageId : null));
  const narrow = useNarrow();
  useEffect(() => {
    if (!engine) return;
    const listOpen = mode !== 'overview' && panelOpen;
    const detailOpen = mode === 'figure' || mode === 'territory' || mode === 'battle' || !!eventId;
    if (narrow) {
      // 窄屏不显示“请在左侧选择”的提示面板：只有列表展开或已选中条目时才有面板
      const covered = listOpen || !!selected || !!eventId;
      // 没有面板时沿用原来的取景（含开场的全图视野），有面板时才把取景压进面板与顶栏之间
      if (!covered) engine.setPadding({ left: 0, right: 0, top: 70, bottom: TIMELINE_H });
      else engine.setPadding({ left: 0, right: 0, top: NARROW_TOP, bottom: Math.round(TIMELINE_H + window.innerHeight * NARROW_PANEL) });
      return;
    }
    engine.setPadding({ left: listOpen ? 430 : 0, right: detailOpen ? 430 : 0, top: 70, bottom: TIMELINE_H });
  }, [engine, mode, panelOpen, eventId, selected, narrow]);
}
