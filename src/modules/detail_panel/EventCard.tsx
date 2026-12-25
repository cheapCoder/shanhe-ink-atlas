import { getLang, t, tx } from '@/locale';
import type { HistoryEvent } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { battlesOfEvent } from '@/data/battles';
import { cityAt, cityNameAt } from '@/data/cities';
import { battleMedia, eventMedia, figureMedia, imageUrl, thumbUrl } from '@/data/media';
import { formatWhen } from '@/utils/year';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { goFigure } from '@/modules/figure_route/goFigure';
import { presentEvent } from '@/modules/playback/usePlayback';
import { openBattleAt } from '@/modules/battle_map/framing';
import { goCity } from '@/modules/places/goPlace';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import MediaFigure from './MediaFigure';
import Meanwhile from './Meanwhile';
import SourceLinks from './SourceLinks';
import TourHold from './TourHold';
import './detailPanel.css';

// 大事详情：纪年地点、配图（没有配图时用动画题图）、讲解、相关人物、战线变迁、同一时期的世界与参考资料
export default function EventCard({ event }: { event: HistoryEvent }) {
  const media = eventMedia(event.id);
  const img = imageUrl(media);
  const cat = CATEGORY_BY_ID.get(event.category);
  const i = EVENTS.indexOf(event);
  const prev = EVENTS[i - 1];
  const next = EVENTS[i + 1];
  const other = getLang() === 'zh' ? event.title.en : event.title.zh;
  const battles = battlesOfEvent(event.id);
  const city = cityAt(event.coord, event.year);

  return (
    <article className="event-card">
      {/* 有配图时不再另放题图：同一个动画已在地图上演着，省下的高度让讲解少滚一屏 */}
      {!img && (
        <div className="event-card__hero">
          <InkSprite kind={event.sprite} size={150} />
        </div>
      )}
      <header className="event-card__head">
        {cat && (
          <span className="event-card__cat seal" title={t(cat.key)}>
            {t(cat.glyph)}
          </span>
        )}
        <div>
          <h2 className="panel-title">{tx(event.title)}</h2>
          <p className="panel-subtitle">{other}</p>
        </div>
      </header>
      <p className="panel-meta">
        <span>
          {t('panel_time')} <b>{formatWhen(event)}</b>
        </span>
        <span>
          {t('panel_place')} <b>{tx(event.place)}</b>
        </span>
        {city && (
          <button className="event-card__city" onClick={() => goCity(city.id)}>
            {t('city_label')} · {tx(cityNameAt(city, event.year))} ›
          </button>
        )}
        {cat && <span>{t(cat.key)}</span>}
      </p>
      <MediaFigure media={media} alt={tx(event.title)} />
      <p className="panel-text">{tx(event.summary)}</p>
      <TourHold />

      {event.figures && event.figures.some((id) => FIGURE_BY_ID.has(id)) && (
        <>
          <h3 className="panel-section">{t('panel_figures')}</h3>
          <div className="event-card__figures">
            {event.figures.map((id) => {
              const f = FIGURE_BY_ID.get(id);
              if (!f) return null;
              const thumb = thumbUrl(figureMedia(id));
              return (
                <button key={id} className="chip" onClick={() => goFigure(id)}>
                  {thumb ? <img src={thumb} alt="" /> : <i />}
                  {tx(f.name)}
                </button>
              );
            })}
          </div>
        </>
      )}

      {battles.length > 0 && (
        <>
          <h3 className="panel-section">{t('panel_battles')}</h3>
          <div className="event-card__figures">
            {battles.map(({ battle, phase }) => {
              const thumb = thumbUrl(battleMedia(battle));
              return (
                <button
                  key={battle.id}
                  className="chip"
                  onClick={() => {
                    useAtlas.getState().setMode('battle');
                    openBattleAt(battle, phase);
                  }}
                >
                  {thumb ? <img src={thumb} alt="" /> : <i />}
                  {tx(battle.name)}
                  {phase > 0 && ` · ${tx(battle.phases[phase].title)}`}
                </button>
              );
            })}
          </div>
        </>
      )}

      <Meanwhile event={event} />

      <h3 className="panel-section">{t('panel_sources')}</h3>
      <SourceLinks wiki={event.wiki} media={media} />

      <nav className="event-card__nav">
        <button className="ink-button ink-button--ghost" disabled={!prev} onClick={() => prev && presentEvent(prev, false)}>
          ‹ {prev ? tx(prev.title) : ''}
        </button>
        <button className="ink-button ink-button--ghost" disabled={!next} onClick={() => next && presentEvent(next, false)}>
          {next ? tx(next.title) : ''} ›
        </button>
      </nav>
    </article>
  );
}
