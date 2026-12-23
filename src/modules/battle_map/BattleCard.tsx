import { useEffect, useRef } from 'react';
import { getLang, t, tf, tx } from '@/locale';
import type { Battle, BattlePhase } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { battleMedia, imageUrl, phaseMedia, topicMedia, wikiLinks } from '@/data/media';
import { formatDated, formatMonth, formatRange } from '@/utils/year';
import { presentEvent } from '@/modules/playback/usePlayback';
import { getMapEngine } from '@/modules/map_view/mapBus';
import InkSprite from '@/modules/ink_sprites/InkSprite';
import ImageCredit from '@/modules/detail_panel/ImageCredit';
import SourceLinks from '@/modules/detail_panel/SourceLinks';
import TourHold from '@/modules/detail_panel/TourHold';
import { SITE_KINDS, sideClass } from './sites';
import { goToPhase } from './framing';
import PhaseRuler from './PhaseRuler';
import '@/modules/detail_panel/detailPanel.css';
import './battle.css';

// 图例：当前战线（两侧着色）、往期战线、攻势与渡海登陆
function Legend({ battle }: { battle: Battle }) {
  return (
    <div className="battle-legend" aria-label={t('battle_legend')}>
      <span>
        <svg viewBox="0 0 40 16" aria-hidden="true">
          <rect x="0" y="0" width="40" height="8" fill="rgba(178, 58, 43, 0.22)" />
          <rect x="0" y="8" width="40" height="8" fill="rgba(62, 92, 118, 0.22)" />
          <path d="M0 8h40" stroke="#1a1612" strokeWidth="2.4" />
        </svg>
        {t('battle_legend_front')}
      </span>
      <span>
        <svg viewBox="0 0 40 16" aria-hidden="true">
          <path d="M0 8h40" stroke="rgba(40, 34, 28, 0.6)" strokeWidth="1.4" strokeDasharray="2 4" strokeLinecap="round" />
        </svg>
        {t('battle_legend_past')}
      </span>
      <span>
        <svg viewBox="0 0 40 16" aria-hidden="true">
          <path d="M1 7.2 27 5.6 27 1.5 39 8 27 14.5 27 10.4 1 8.8Z" fill="rgba(178, 58, 43, 0.5)" stroke="#7a1e14" strokeWidth="1" strokeLinejoin="round" />
        </svg>
        {t('battle_legend_thrust')}
      </span>
      <span>
        <svg viewBox="0 0 40 16" aria-hidden="true">
          <path d="M1 7.2 27 5.6 27 1.5 39 8 27 14.5 27 10.4 1 8.8Z" fill="rgba(62, 92, 118, 0.2)" stroke="#24394d" strokeWidth="1" strokeDasharray="3 2" strokeLinejoin="round" />
        </svg>
        {t('battle_legend_sea')}
      </span>
      <span className="battle-legend__sides">
        <i className="battle-swatch is-side0" />
        {tx(battle.sides[0].name)}
        <i className="battle-swatch is-side1" />
        {tx(battle.sides[1].name)}
      </span>
    </div>
  );
}

// 当前阶段：讲解、配图与这一阶段的战地纪事（点选即在地图上标出，关联大事可跳转）
function PhaseDetail({ phase }: { phase: BattlePhase }) {
  const siteFocus = useAtlas((s) => s.siteFocus);
  const { setSiteFocus, setMode } = useAtlas.getState();
  const media = phaseMedia(phase);
  const img = imageUrl(media);
  const links = wikiLinks(phase.wiki);
  const more = getLang() === 'zh' ? links.zh : links.en;
  return (
    <div className="station battle-phase">
      <p className="station__text">{tx(phase.detail)}</p>
      {img && (
        <figure className="panel-figure station__figure">
          <img src={img} alt={tx(phase.title)} loading="lazy" width={media?.width} height={media?.height} />
          <ImageCredit media={media} />
        </figure>
      )}
      {!!phase.sites?.length && (
        <>
          <h4 className="battle-phase__head">{t('battle_sites')}</h4>
          <ul className="battle-sites">
            {phase.sites.map((s, i) => {
              const kind = SITE_KINDS[s.kind];
              const event = s.event ? EVENT_BY_ID.get(s.event) : undefined;
              const site = wikiLinks(s.wiki);
              const read = getLang() === 'zh' ? site.zh : site.en;
              return (
                <li key={i} className={siteFocus === i ? 'is-focus' : ''}>
                  <button
                    className="battle-sites__main"
                    title={t('battle_on_map')}
                    onClick={() => {
                      setSiteFocus(siteFocus === i ? null : i);
                      const engine = getMapEngine();
                      if (engine && siteFocus !== i) engine.flyTo(s.coord, Math.max(engine.zoomLevel, 5), 1200);
                    }}
                  >
                    <i className={`seal battle-seal ${sideClass(s.side)}`} aria-label={t(kind.key)}>
                      {kind.glyph}
                    </i>
                    <span className="battle-sites__name">
                      {tx(s.name)}
                      {s.date && <em className="latin">{formatDated(parseInt(s.date, 10), s.date)}</em>}
                    </span>
                    <span className="battle-sites__note">{tx(s.note)}</span>
                  </button>
                  {(event || read) && (
                    <p className="battle-sites__links">
                      {event && (
                        <button
                          className="chip"
                          onClick={() => {
                            setMode('events');
                            presentEvent(event, false);
                          }}
                        >
                          <i className="seal station__seal">事</i>
                          {t('figure_event')}: {tx(event.title)}
                        </button>
                      )}
                      {read && (
                        <a href={read} target="_blank" rel="noreferrer">
                          {t('figure_more')} ↗
                        </a>
                      )}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
      {more && (
        <p className="station__links">
          <a href={more} target="_blank" rel="noreferrer">
            {t('figure_more')} ↗
          </a>
        </p>
      )}
      <TourHold />
    </div>
  );
}

// 战役详情：题图、时间战区、交战双方、概述、图例与可逐阶段推演的战局
export default function BattleCard({ battle }: { battle: Battle }) {
  const battleStep = useAtlas((s) => s.battleStep);
  const playing = useAtlas((s) => s.playing);
  const { setPlaying } = useAtlas.getState();
  const list = useRef<HTMLOListElement>(null);
  const media = battleMedia(battle);
  const img = imageUrl(media);
  const last = battle.phases.length - 1;
  const current = Math.min(last, Math.floor(battleStep + 1e-6));
  const other = getLang() === 'zh' ? battle.name.en : battle.name.zh;

  // 当前阶段连同讲解滚到面板上方；停在第一阶段时不滚，留着题图、概述与图例
  useEffect(() => {
    if (current > 0) list.current?.querySelector('.is-current')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [current]);

  const play = () => {
    if (playing) return setPlaying(false);
    // 从头再来时先回到第一阶段；起步的取景由播放驱动负责
    if (current >= last) goToPhase(battle, 0);
    setPlaying(true);
  };

  return (
    <article className="figure-card battle-card">
      <header className="figure-card__head">
        <div className="figure-card__portrait battle-card__portrait">{img ? <img src={img} alt={tx(battle.name)} /> : <InkSprite kind={battle.sprite} size={84} />}</div>
        <div>
          <h2 className="panel-title">{tx(battle.name)}</h2>
          <p className="panel-subtitle">{other}</p>
        </div>
      </header>
      <p className="panel-meta">
        <span>
          {t('battle_time')} <b>{formatRange(battle.from, battle.to)}</b>
        </span>
        <span>
          {t('battle_place')} <b>{tx(battle.place)}</b>
        </span>
      </p>
      <p className="panel-text">{tx(battle.summary)}</p>
      <Legend battle={battle} />

      <h3 className="panel-section figure-card__bar">
        {t('battle_course')}
        <span className="figure-card__count latin">{tf('battle_step', { i: current + 1, n: battle.phases.length })}</span>
      </h3>
      <div className="figure-card__controls">
        <button className="ink-button ink-button--ghost" onClick={() => goToPhase(battle, current - 1)} disabled={current <= 0} title={t('battle_prev')} aria-label={t('battle_prev')}>
          ‹
        </button>
        <button className="ink-button figure-card__play" onClick={play}>
          {playing ? t('timeline_pause') : t('battle_play')}
        </button>
        <button className="ink-button ink-button--ghost" onClick={() => goToPhase(battle, current + 1)} disabled={current >= last} title={t('battle_next')} aria-label={t('battle_next')}>
          ›
        </button>
      </div>
      <PhaseRuler battle={battle} current={current} />
      <ol className="figure-card__route battle-card__phases" ref={list}>
        {battle.phases.map((p, i) => (
          <li key={i} className={`${i === current ? 'is-current' : ''}${i < current ? ' is-past' : ''}`}>
            <button onClick={() => goToPhase(battle, i)} aria-current={i === current ? 'step' : undefined}>
              <span className="figure-card__year latin">{formatMonth(p.year, p.date)}</span>
              <span className="figure-card__place">{tx(p.title)}</span>
            </button>
            {i === current && <PhaseDetail phase={p} />}
          </li>
        ))}
      </ol>

      <h3 className="panel-section">{t('battle_basis')}</h3>
      <p className="battle-card__basis">{tx(battle.basis)}</p>
      <h3 className="panel-section">{t('panel_sources')}</h3>
      <SourceLinks wiki={battle.wiki} media={topicMedia(battle.wiki)} />
    </article>
  );
}
