import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { t, tf, tx } from '@/locale';
import { useAtlas, type TourDepth } from '@/store/useAtlas';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { TOURS } from '@/data/tours';
import { usePopover } from '@/modules/common/usePopover';
import { startQuiz } from '@/modules/quiz/useQuiz';
import { nationRoutes, planMinutes, planOf } from './tour';
import { startRoute } from './usePlayback';
import './tourMenu.css';

const DEPTHS: TourDepth[] = [1, 2, 3];

// 导览路线：通史三档、专题、国别，各注明多少则、约多少分钟；另可关掉停驻，或改为读完手动翻页
export default function TourMenu() {
  const { open, setOpen, box } = usePopover<HTMLDivElement>();
  const { tour, tourDepth, tourManual, routeId, speed } = useAtlas(
    useShallow((s) => ({ tour: s.tour, tourDepth: s.tourDepth, tourManual: s.tourManual, routeId: s.routeId, speed: s.speed })),
  );
  const { setTour, setTourDepth, setTourManual } = useAtlas.getState();
  const nations = useMemo(nationRoutes, []);
  const length = (id: string, depth: TourDepth = 1) => {
    const plan = planOf(id, depth);
    return tf('tour_length', { n: plan.stops.length, m: planMinutes(plan, speed) });
  };
  const go = (id: string, depth?: TourDepth) => {
    if (depth) setTourDepth(depth);
    setOpen(false);
    startRoute(id);
  };
  const isActive = (id: string, depth?: TourDepth) => tour && routeId === id && (!depth || tourDepth === depth);

  return (
    <div className="tour-menu" ref={box}>
      <button className={`tour-menu__button${tour ? '' : ' is-off'}`} aria-haspopup="dialog" aria-expanded={open} title={t('tour_menu')} onClick={() => setOpen(!open)}>
        <small>{t('timeline_tour')}</small>
        <span>{planOf(routeId, tourDepth).name}</span>
        <i aria-hidden="true">▴</i>
      </button>
      {open && (
        <div className="tour-menu__sheet" role="dialog" aria-label={t('tour_menu')}>
          <button className="tour-menu__quiz" onClick={() => startQuiz()}>
            <i className="seal">{t('quiz_glyph')}</i>
            <b>{t('quiz_title')}</b>
            <span>{t('quiz_line')}</span>
          </button>
          <h3>{t('tour_general')}</h3>
          <div className="tour-menu__depths">
            {DEPTHS.map((d) => (
              <button key={d} className={isActive('', d) ? 'is-active' : ''} onClick={() => go('', d)}>
                <b>{t(`tour_depth_${d}`)}</b>
                <span>{t(`tour_hint_${d}`)}</span>
                <small>{length('', d)}</small>
              </button>
            ))}
          </div>
          {TOURS.length > 0 && (
            <>
              <h3>{t('tour_themes')}</h3>
              <div className="tour-menu__themes">
                {TOURS.map((r) => (
                  <button key={r.id} className={isActive(`t:${r.id}`) ? 'is-active' : ''} onClick={() => go(`t:${r.id}`)}>
                    <i className="seal">{r.glyph}</i>
                    <b>{tx(r.name)}</b>
                    <span>{tx(r.note)}</span>
                    <small>{length(`t:${r.id}`)}</small>
                  </button>
                ))}
              </div>
            </>
          )}
          <h3>{t('tour_nations')}</h3>
          <div className="tour-menu__nations">
            {nations.map((n) => (
              <button key={n.id} className={isActive(`l:${n.id}`) ? 'is-active' : ''} title={length(`l:${n.id}`)} onClick={() => go(`l:${n.id}`)}>
                <i style={{ background: LINEAGE_BY_ID.get(n.id)!.color }} />
                {tx(LINEAGE_BY_ID.get(n.id)!.name)}
                <small>{n.count}</small>
              </button>
            ))}
          </div>
          <div className="tour-menu__foot">
            <label>
              <input className="ink-switch" type="checkbox" checked={tour} onChange={(e) => setTour(e.target.checked)} />
              {t('tour_on')}
            </label>
            <div role="radiogroup" aria-label={t('tour_pace')}>
              {[false, true].map((manual) => (
                <button key={String(manual)} role="radio" aria-checked={tourManual === manual} disabled={!tour} className={tourManual === manual ? 'is-active' : ''} onClick={() => setTourManual(manual)}>
                  {t(manual ? 'tour_pace_manual' : 'tour_pace_auto')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
