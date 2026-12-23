import { useMemo, useRef, useState } from 'react';
import { t, tf, tx, type LocaleKey } from '@/locale';
import type { Region } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { BATTLES } from '@/data/battles';
import { battleMedia, thumbUrl } from '@/data/media';
import { formatRange } from '@/utils/year';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { openBattleAt } from './framing';
import './battle.css';

// 地区筛选：只列出有战役的地区（文案与人物列表共用）
const REGIONS: { id: Region; key: LocaleKey }[] = [
  { id: 'china', key: 'region_china' },
  { id: 'east-asia', key: 'region_east_asia' },
  { id: 'south-asia', key: 'region_south_asia' },
  { id: 'central-asia', key: 'region_central_asia' },
  { id: 'west-asia', key: 'region_west_asia' },
  { id: 'europe', key: 'region_europe' },
  { id: 'africa', key: 'region_africa' },
  { id: 'americas', key: 'region_americas' },
].filter((r) => BATTLES.some((b) => b.region === r.id)) as { id: Region; key: LocaleKey }[];

// 战役列表：按地区筛选，按名称、战区或交战方检索，选中后从第一阶段看起
export default function BattleList() {
  const battleId = useAtlas((s) => s.battleId);
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<Region | null>(null);
  const timer = useRef(0);
  // 鼠标停在条目上时，预先备好第一阶段的疆域切片与退淡后的代理纹理，点选后镜头飞行不必等待
  const prefetch = (year: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => getMapEngine()?.prefetchYear(year, { key: 'battle', level: () => 0 }), 120);
  };
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BATTLES.filter((b) => (!region || b.region === region) && (!q || [b.name, b.place, ...b.sides.map((s) => s.name)].some((x) => x.zh.toLowerCase().includes(q) || x.en.toLowerCase().includes(q))));
  }, [query, region]);

  return (
    <section className="side-list">
      <h2 className="panel-section side-list__title">
        {t('battle_list')}
        <span className="side-list__count">{list.length}</span>
      </h2>
      <input className="side-list__search" type="search" placeholder={t('battle_search')} value={query} onChange={(e) => setQuery(e.target.value)} />
      {REGIONS.length > 1 && (
        <div className="side-list__filters">
          <button className={region === null ? 'is-active' : ''} onClick={() => setRegion(null)}>
            {t('figure_all')}
          </button>
          {REGIONS.map((r) => (
            <button key={r.id} className={r.id === region ? 'is-active' : ''} onClick={() => setRegion(r.id)}>
              {t(r.key)}
            </button>
          ))}
        </div>
      )}
      {list.length === 0 && <p className="side-list__empty">{t('events_empty')}</p>}
      <ul className="figure-list">
        {list.map((b) => {
          const img = thumbUrl(battleMedia(b));
          return (
            <li key={b.id}>
              <button className={`figure-list__item battle-list__item${b.id === battleId ? ' is-active' : ''}`} onClick={() => openBattleAt(b)} onPointerEnter={() => prefetch(b.phases[0].year)} onPointerLeave={() => window.clearTimeout(timer.current)}>
                <span className="figure-list__avatar">{img ? <img src={img} alt="" loading="lazy" /> : <InkSprite kind={b.sprite} size={40} />}</span>
                <span className="figure-list__name">{tx(b.name)}</span>
                <span className="figure-list__meta">
                  {formatRange(b.from, b.to)} · {tx(b.place)} · {tf('battle_phases', { n: b.phases.length })}
                </span>
                <span className="battle-list__sides">
                  <i className="battle-swatch is-side0" />
                  <span className="battle-list__side is-first">{tx(b.sides[0].name)}</span>
                  <span className="battle-list__vs">/</span>
                  <i className="battle-swatch is-side1" />
                  <span className="battle-list__side">{tx(b.sides[1].name)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
