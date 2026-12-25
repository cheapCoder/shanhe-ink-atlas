import { useMemo } from 'react';
import { getLang, t, tx } from '@/locale';
import type { City } from '@/types';
import { useAtlas, YEAR_MAX } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURES } from '@/data/figures';
import { cityAt, cityNameAt } from '@/data/cities';
import { topicMedia } from '@/data/media';
import { approxText } from '@/utils/yearText';
import { formatYear, formatYearShort } from '@/utils/year';
import { goFigure } from '@/modules/figure_route/goFigure';
import { presentEvent } from '@/modules/playback/usePlayback';
import MediaFigure from '@/modules/detail_panel/MediaFigure';
import SourceLinks from '@/modules/detail_panel/SourceLinks';
import { goCity } from './goPlace';
import './places.css';

interface Row {
  key: string;
  when: string;
  text: string;
  current?: boolean;
  go: () => void;
}

function Rows({ title, rows }: { title: string; rows: Row[] }) {
  if (!rows.length) return null;
  return (
    <>
      <h3 className="panel-section">{title}</h3>
      <ul className="city-card__rows">
        {rows.map((r) => (
          <li key={r.key} className={r.current ? 'is-current' : ''}>
            <button onClick={r.go}>
              <b className="latin">{r.when}</b>
              {r.text}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

// 名城详情：历代名称、作为都城的时段、在此发生的大事与到过此地的人物
export default function CityCard({ city }: { city: City }) {
  const year = useAtlas((s) => Math.round(s.year));
  const lang = getLang();
  const media = topicMedia(city.wiki);
  const name = cityNameAt(city, year);
  const now = city.names[city.names.length - 1].name;

  const [events, visits] = useMemo(() => {
    return [
      EVENTS.filter((e) => cityAt(e.coord, e.year) === city),
      FIGURES.flatMap((f) => f.route.flatMap((w, step) => (cityAt(w.coord, w.year) === city ? [{ f, w, step }] : []))).sort((a, b) => a.w.year - b.w.year),
    ];
  }, [city]);

  return (
    <article className="city-card">
      <header className="city-card__head">
        <span className="city-card__seal seal">{t('city_glyph')}</span>
        <div>
          <h2 className="panel-title">{tx(name)}</h2>
          <p className="panel-subtitle">
            {lang === 'zh' ? name.en : name.zh}
            {tx(name) !== tx(now) && ` · ${t('city_now')} ${tx(now)}`}
          </p>
        </div>
      </header>
      <p className="panel-meta">
        <span>
          {t('city_founded')} <b>{approxText(city.approx, lang) + formatYear(city.founded)}</b>
        </span>
        {city.ruined !== undefined && (
          <span>
            {t('city_ruined')} <b>{formatYear(city.ruined)}</b>
          </span>
        )}
      </p>
      <MediaFigure media={media} alt={tx(name)} />
      <p className="panel-text">{tx(city.summary)}</p>

      {city.names.length > 1 && (
        <Rows
          title={t('city_names')}
          rows={city.names.map((n) => ({ key: `${n.from}`, when: formatYearShort(n.from), text: tx(n.name), current: year >= city.founded && n.name === name, go: () => goCity(city.id, n.from) }))}
        />
      )}
      <Rows
        title={t('city_capital')}
        rows={(city.capital ?? []).map((c) => ({ key: `${c.from}${c.of.en}`, when: formatYearShort(c.from) + (c.to >= YEAR_MAX ? t('year_since') : `—${formatYearShort(c.to)}`), text: tx(c.of), current: year >= c.from && year <= c.to, go: () => goCity(city.id, c.from) }))}
      />
      <Rows title={t('city_events')} rows={events.map((e) => ({ key: e.id, when: formatYearShort(e.year), text: tx(e.title), go: () => presentEvent(e, false) }))} />
      <Rows title={t('city_visits')} rows={visits.map(({ f, w, step }) => ({ key: `${f.id}-${step}`, when: formatYearShort(w.year), text: `${tx(f.name)} · ${tx(w.note)}`, go: () => goFigure(f.id, step) }))} />

      <h3 className="panel-section">{t('panel_sources')}</h3>
      <SourceLinks wiki={city.wiki} media={media} />
    </article>
  );
}
