import { useMemo, useRef, useState } from 'react';
import { t, tf, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { BATTLES } from '@/data/battles';
import { battleMedia, thumbUrl } from '@/data/media';
import { formatRange } from '@/utils/year';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { openBattleAt } from './framing';
import './battle.css';

// 战役列表：按名称、战区或交战方检索，选中后从第一阶段看起
export default function BattleList() {
  const battleId = useAtlas((s) => s.battleId);
  const [query, setQuery] = useState('');
  const timer = useRef(0);
  // 鼠标停在条目上时，预先备好第一阶段的疆域切片与退淡后的代理纹理，点选后镜头飞行不必等待
  const prefetch = (year: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => getMapEngine()?.prefetchYear(year, { key: 'battle', level: () => 0 }), 120);
  };
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BATTLES;
    return BATTLES.filter((b) => [b.name, b.place, ...b.sides.map((s) => s.name)].some((x) => x.zh.toLowerCase().includes(q) || x.en.toLowerCase().includes(q)));
  }, [query]);

  return (
    <section className="side-list">
      <h2 className="panel-section side-list__title">
        {t('battle_list')}
        <span className="side-list__count">{list.length}</span>
      </h2>
      <input className="side-list__search" type="search" placeholder={t('battle_search')} value={query} onChange={(e) => setQuery(e.target.value)} />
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
