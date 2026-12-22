import { useEffect, useRef } from 'react';
import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { LINEAGE_BY_ID, LINEAGE_GROUPS } from '@/data/lineages';
import { formatYearShort } from '@/utils/year';
import { useEngine } from '@/modules/map_view/useMapState';
import { areaSeries, levelOf, lineageSpan } from './lineage';
import './territory.css';

// 国家与文明列表：按地域分组，选中后跳到该国疆域极盛（或另行指定）的年代
export default function CountryList() {
  const lineageId = useAtlas((s) => s.lineageId);
  const { openLineage, setYear } = useAtlas.getState();
  const engine = useEngine();

  const peakYear = (id: string): number | null => {
    const l = LINEAGE_BY_ID.get(id)!;
    if (l.showcase !== undefined) return l.showcase;
    const pts = engine ? areaSeries(l, engine.store.areas, engine.store.list.map((m) => m.year)) : [];
    const peak = pts.reduce<(typeof pts)[number] | null>((a, b) => (!a || b.core > a.core ? b : a), null);
    return peak ? peak.year : null;
  };

  const choose = (id: string) => {
    openLineage(id);
    const year = peakYear(id);
    if (year !== null) setYear(year);
  };

  // 鼠标在条目上稍作停留，就先备好那一年的切片与画稿，点下去时镜头可以立刻起飞
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const warm = (id: string) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const year = peakYear(id);
      const l = LINEAGE_BY_ID.get(id)!;
      if (year !== null) engine?.prefetchYear(year, { key: id, level: (name, subj, y) => levelOf(l, name, subj, y) });
    }, 120);
  };

  return (
    <section className="country-list">
      <h2 className="panel-section country-list__title">{t('country_list')}</h2>
      <ul>
        {LINEAGE_GROUPS.map((g) => (
          <li key={g.name.en}>
            <h3 className="country-list__group">{tx(g.name)}</h3>
            <ul>
              {g.ids.map((id) => {
                const l = LINEAGE_BY_ID.get(id)!;
                const [from, to] = lineageSpan(l);
                return (
                  <li key={id}>
                    <button className={`country-list__item${id === lineageId ? ' is-active' : ''}`} aria-pressed={id === lineageId} onClick={() => choose(id)} onPointerEnter={() => warm(id)} onFocus={() => warm(id)}>
                      <i style={{ background: l.color }} />
                      <span className="country-list__name">{tx(l.name)}</span>
                      <span className="country-list__span latin">
                        {formatYearShort(from)} — {to >= 2000 ? t('country_now') : formatYearShort(to)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
