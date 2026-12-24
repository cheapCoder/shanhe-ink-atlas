import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import { goToPhase } from '@/modules/battle_map/framing';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { lineagePeriods, periodAt } from '@/modules/territory/lineage';
import { useQuiz } from '@/modules/quiz/useQuiz';
import { EMBED } from '@/modules/embed/embed';
import { frameLeg, presentEvent, skipStop } from './usePlayback';

// 按模式前后切换：大事、人物行迹站点、战局阶段或疆域时期
function step(dir: 1 | -1) {
  const s = useAtlas.getState();
  // 导览途中左右键跳站，不打断播放
  if (s.mode === 'overview' && s.tour && s.playing) return skipStop(dir);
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
    const i = Math.min(periods.length - 1, Math.max(0, periodAt(periods, s.year) + dir));
    if (periods.length) s.setYear(periods[i]);
    return;
  }
  const cur = s.eventId ? EVENTS.findIndex((e) => e.id === s.eventId) : -1;
  const next = cur >= 0 ? EVENTS[cur + dir] : dir > 0 ? EVENTS.find((e) => e.year > s.year) : [...EVENTS].reverse().find((e) => e.year < s.year);
  if (next) presentEvent(next, false);
}

// 键盘：空格播放/暂停，左右方向键切换，/ 或 Ctrl+K 检索，Esc 收起详情
export function useHotkeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useAtlas.getState();
      if (!s.started || useQuiz.getState().on) return;
      // 嵌入的小窗里没有检索
      const finds = !EMBED;
      // Ctrl/⌘ + K 随处可用，“/”只在没有输入框时
      if (finds && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        return s.setFinderOpen(!s.finderOpen);
      }
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select')) return;
      // 对话框开着时，按键不驱动底下的地图；数据说明没有自己的按键处理，由这里代为收起
      if (document.querySelector('[aria-modal="true"]')) {
        if (e.key === 'Escape') s.setNotesOpen(false);
        return;
      }
      if (finds && e.key === '/') {
        e.preventDefault();
        return s.setFinderOpen(true);
      }
      if (e.code === 'Space') {
        // 用 Tab 键走到按钮、链接上时，空格是按下它
        if (target.closest('button, a')?.matches(':focus-visible')) return;
        e.preventDefault();
        s.togglePlay();
      } else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Escape') {
        if (s.siteFocus !== null) s.setSiteFocus(null);
        else s.openEvent(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
