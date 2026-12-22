// 去看一个人物：打开其行迹，年份随之切换。各处入口（列表、检索、大事卡上的人物）共用
import { useAtlas } from '@/store/useAtlas';
import { FIGURE_BY_ID } from '@/data/figures';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { frameLeg } from '@/modules/playback/usePlayback';

// 指明站点时镜头框住那一程，否则框住一生行迹
export function goFigure(id: string, stop = -1) {
  const f = FIGURE_BY_ID.get(id)!;
  const s = useAtlas.getState();
  s.setMode('figure');
  s.openFigure(id);
  s.setRouteStep(Math.max(0, stop));
  s.setYear(f.route[Math.max(0, stop)].year);
  if (stop >= 0) return frameLeg(id, stop);
  getMapEngine()?.flyToBounds(
    f.route.map((w) => w.coord),
    4.5,
    1600,
  );
}
