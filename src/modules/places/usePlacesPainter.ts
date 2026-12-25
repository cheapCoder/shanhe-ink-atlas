import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { useLocale } from '@/locale';
import { forgetWidths } from '@/modules/figure_route/routePainter';
import { useEngine } from '@/modules/map_view/useMapState';
import { useQuiz } from '@/modules/quiz/useQuiz';
import { showsPlaces } from './goPlace';
import { clearPlaces, makePlacesPainter, turnsBefore } from './placesPainter';

// 把名城与古道画笔挂到地图特效层；答题时隐去，免得透露年份
export function usePlacesPainter() {
  const engine = useEngine();
  const shown = useAtlas((s) => showsPlaces(s.mode));
  const cities = useAtlas((s) => s.showCities);
  const corridors = useAtlas((s) => s.showCorridors);
  const cityId = useAtlas((s) => s.cityId);
  const corridorId = useAtlas((s) => s.corridorId);
  const lang = useLocale((s) => s.lang);
  const quiz = useQuiz((s) => s.on);
  useEffect(() => {
    if (!engine || !shown || quiz || (!cities && !corridors && !cityId && !corridorId)) return;
    const remove = engine.addPainter(makePlacesPainter({ cities, corridors, zoom: () => engine.zoomLevel, names: () => engine.nameBoxes() }));
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.year !== prev.year && turnsBefore(s.year) !== turnsBefore(prev.year)) engine.kick();
    });
    // 字体分片陆续到达：先前用后备字体写的城名重写一遍
    const rewrite = () => {
      forgetWidths();
      engine.kick();
    };
    document.fonts.addEventListener('loadingdone', rewrite);
    return () => {
      document.fonts.removeEventListener('loadingdone', rewrite);
      unsub();
      remove();
      clearPlaces();
    };
  }, [engine, shown, quiz, cities, corridors, cityId, corridorId, lang]);
}
