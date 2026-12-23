import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import { goToPhase } from '@/modules/battle_map/framing';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { lineagePeriods } from '@/modules/territory/lineage';
import { frameLeg, presentEvent } from './usePlayback';

// 按模式前后切换：大事、人物行迹站点、战局阶段或疆域时期
function step(dir: 1 | -1) {
  const s = useAtlas.getState();
  s.setPlaying(false);
  if (s.mode === 'figure' && s.figureId) {
    const f = FIGURE_BY_ID.get(s.figureId)!;
    const i = Math.min(f.route.length - 1, Math.max(0, Math.round(s.routeStep) + dir));
    s.setRouteStep(i);
    s.setYear(f.route[i].year);
    frameLeg(f.id, i);
    return;
  }
  if (s.mode === 'battle' && s.battleId) {
    const b = BATTLE_BY_ID.get(s.battleId)!;
    goToPhase(b, Math.round(s.battleStep) + dir);
    return;
  }
  if (s.mode === 'territory' && s.lineageId) {
    const periods = lineagePeriods(LINEAGE_BY_ID.get(s.lineageId)!, getMapEngine()?.store.list.map((m) => m.year) ?? []);
    const i = Math.min(periods.length - 1, Math.max(0, s.periodStep + dir));
    s.setPeriodStep(i);
    s.setYear(periods[i]);
    return;
  }
  const cur = s.eventId ? EVENTS.findIndex((e) => e.id === s.eventId) : -1;
  const next = cur >= 0 ? EVENTS[cur + dir] : dir > 0 ? EVENTS.find((e) => e.year > s.year) : [...EVENTS].reverse().find((e) => e.year < s.year);
  if (next) presentEvent(next, false);
}

// 键盘：空格播放/暂停，左右方向键切换，Esc 收起详情
export function useHotkeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select')) return;
      const s = useAtlas.getState();
      if (!s.started) return;
      if (e.code === 'Space') {
        e.preventDefault();
        // 战役推演到了最后一阶段，再按空格从头推演（与详情卡上的按钮一致）
        const b = s.mode === 'battle' && s.battleId ? BATTLE_BY_ID.get(s.battleId) : null;
        if (b && !s.playing && Math.round(s.battleStep) >= b.phases.length - 1) goToPhase(b, 0);
        useAtlas.getState().togglePlay();
      } else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Escape') {
        if (s.notesOpen) s.setNotesOpen(false);
        else if (s.siteFocus !== null) s.setSiteFocus(null);
        else s.openEvent(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
