import { getLang, t, tx } from '@/locale';
import type { Corridor } from '@/types';
import { topicMedia } from '@/data/media';
import MediaFigure from '@/modules/detail_panel/MediaFigure';
import SourceLinks from '@/modules/detail_panel/SourceLinks';
import { approxText } from '@/utils/yearText';
import { formatSpan, goCorridor } from './goPlace';
import './places.css';

// 古道与工程线详情：类别、使用年代、配图与讲解；可把镜头框到整条线路
export default function CorridorCard({ corridor }: { corridor: Corridor }) {
  const media = topicMedia(corridor.wiki);
  return (
    <article className="city-card">
      <header className="city-card__head">
        <span className="city-card__seal seal">{t(`corridor_glyph_${corridor.kind}`)}</span>
        <div>
          <h2 className="panel-title">{tx(corridor.name)}</h2>
          <p className="panel-subtitle">{getLang() === 'zh' ? corridor.name.en : corridor.name.zh}</p>
        </div>
      </header>
      <p className="panel-meta">
        <span>{t(`corridor_${corridor.kind}`)}</span>
        <span>
          {t('panel_time')} <b>{approxText(corridor.approx, getLang()) + formatSpan(corridor.from, corridor.to)}</b>
        </span>
      </p>
      <MediaFigure media={media} alt={tx(corridor.name)} />
      <p className="panel-text">{tx(corridor.summary)}</p>
      <button className="ink-button ink-button--ghost" onClick={() => goCorridor(corridor.id)}>
        {t('corridor_frame')}
      </button>
      <h3 className="panel-section">{t('panel_sources')}</h3>
      <SourceLinks wiki={corridor.wiki} media={media} />
    </article>
  );
}
