import { useEffect, useRef } from 'react';
import type { Lang } from '@/types';
import { MapEngine, type EnginePolicy } from './engine/MapEngine';
import { getCenter, setCenter } from './engine/projection';
import { CINNABAR } from './engine/palette';
import { setMapEngine } from './mapBus';
import { insets } from './panelInsets';
import { useAtlas } from '@/store/useAtlas';
import { useLocale } from '@/locale';
import { liveLabelEpoch, polityLabel } from '@/data/polityNames';
import { RIVER_EN, SEA_LABEL_EN } from '@/data/geoNames';
import { LINEAGES, LINEAGE_BY_ID } from '@/data/lineages';
import { levelOf } from '@/modules/territory/lineage';
import { placeAt } from '@/modules/places/placesPainter';
import { useHover } from '@/store/useHover';
import { useCenter } from '@/store/useCenter';
import { EMBED, embedAccepts } from '@/modules/embed/embed';
import './mapView.css';

// 战役模式下各政权设色一律退淡，让战线与攻势浮在上面
const NONE = () => 0 as const;

function highlightFor(lineageId: string | null, mode: string): Pick<EnginePolicy, 'highlight' | 'highlightKey' | 'labelFade'> {
  // 战役所在年份的疆域切片常与战时归属不符（如1941年的战线叠在1938年的国界上），政权名一并退淡
  if (mode === 'battle') return { highlight: NONE, highlightKey: 'battle', labelFade: 0.45 };
  const lineage = lineageId && mode === 'territory' ? LINEAGE_BY_ID.get(lineageId) : null;
  if (!lineage) return { highlight: null, highlightKey: null, labelFade: 1 };
  return { highlight: (name, subj, year) => levelOf(lineage, name, subj, year), highlightKey: lineage.id, labelFade: 1 };
}

// 标注随界面语言：政权名、河流与岛礁地名
const namingFor = (lang: Lang): Pick<EnginePolicy, 'lang' | 'nameOf' | 'placeName'> => ({
  lang,
  nameOf: (name, snapshotYear, year) => polityLabel(lang, name, snapshotYear, year),
  placeName: (zh) => (lang === 'zh' ? zh : (RIVER_EN[zh] ?? SEA_LABEL_EN[zh] ?? null)),
});

export default function MapView() {
  const ref = useRef<HTMLDivElement>(null);
  const center = useCenter((s) => s.center);
  // 换居中方式要重建引擎，记下之前看着哪里
  const seen = useRef<MapEngine['focus'] | null>(null);

  useEffect(() => {
    const { lineageId, mode } = useAtlas.getState();
    const engine = new MapEngine(
      ref.current!,
      { ...namingFor(useLocale.getState().lang), labelEpoch: liveLabelEpoch, ...highlightFor(lineageId, mode), highlightColor: CINNABAR },
      {
        onHover: (p, meta, [x, y]) =>
          useHover.getState().setHover(
            p && meta ? { name: p.name, subj: p.subj, area: p.area, prec: p.prec, fixed: p.fixed, snapshot: meta.year, synthetic: meta.synthetic, x, y } : null,
          ),
        overMark: (screen) => placeAt(screen) !== null,
        onClick: (p, _at, screen) => {
          const s = useAtlas.getState();
          const place = placeAt(screen);
          if (place) return 'city' in place ? s.openCity(place.city) : s.openCorridor(place.corridor);
          const year = engine.snapshot?.meta.year;
          if (!p || year === undefined || s.mode !== 'territory') return;
          const hit = LINEAGES.find((l) => levelOf(l, p.name, p.subj, year) === 1);
          if (hit) s.openLineage(hit.id);
        },
        accepts: EMBED ? embedAccepts : undefined,
      },
    );
    // 先告知面板占去的边距，下面回到原处时才对得准
    engine.setInsets(insets);
    setMapEngine(engine);
    const { at, zoom } = seen.current ?? { at: null, zoom: 1 };
    if (at && zoom > 1.25) engine.flyTo(at, zoom / (window.innerWidth < 760 ? 1.45 : 1), 0);
    if (import.meta.env.DEV) Object.assign(window, { __atlas: { engine, store: useAtlas } });
    engine.init(useAtlas.getState().year).then(
      () => {
        void engine.setYear(useAtlas.getState().year);
        useAtlas.getState().setReady(true);
      },
      (err: unknown) => {
        console.warn('[地图] 载入失败', err);
        useAtlas.getState().setFailed(true);
      },
    );
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.year !== prev.year) void engine.setYear(s.year);
      if (s.lineageId !== prev.lineageId || s.mode !== prev.mode) engine.setPolicy(highlightFor(s.lineageId, s.mode));
    });
    const unsubLang = useLocale.subscribe((s, prev) => {
      if (s.lang !== prev.lang) engine.setPolicy(namingFor(s.lang));
    });
    return () => {
      // 此时投影可能已换了中心：退回原先那一种，才能换算出眼前的经纬度
      const now = getCenter();
      setCenter(center);
      seen.current = engine.focus;
      setCenter(now);
      unsub();
      unsubLang();
      setMapEngine(null);
      engine.destroy();
    };
  }, [center]);

  return <div className="map-view" ref={ref} />;
}
