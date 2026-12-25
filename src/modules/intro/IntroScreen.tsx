import { useState } from 'react';
import { t, tf, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { BATTLES, BATTLE_BY_ID } from '@/data/battles';
import { CITIES } from '@/data/cities';
import { TOUR_BY_ID } from '@/data/tours';
import { FIGURES, FIGURE_BY_ID } from '@/data/figures';
import { useEngine } from '@/modules/map_view/useMapState';
import { LangToggle, SoundToggle } from '@/modules/title_bar/ModeTabs';
import { hasDeepLink, initialEntry, presetLink } from '@/modules/share/urlState';
import { REPO_URL } from '@/data/sources';
import { captionOf } from '@/modules/share/caption';
import InkMountains from './InkMountains';
import './intro.css';

const STOPS = FIGURES.reduce((n, f) => n + f.route.length, 0);

// 捷径：专题、人物、战役，展卷即看；另有看图猜年代的“识年”
const SHORTCUTS: { hash: string; glyph: string; label: () => string }[] = [
  { hash: 'r=t:silk-road', glyph: '丝', label: () => tx(TOUR_BY_ID.get('silk-road')!.name) },
  { hash: 'f=xuanzang', glyph: '行', label: () => tf('app_shortcut_figure', { name: tx(FIGURE_BY_ID.get('xuanzang')!.name) }) },
  { hash: 'b=eastern-front-ww2', glyph: '战', label: () => tx(BATTLE_BY_ID.get('eastern-front-ww2')!.name) },
  { hash: 'r=t:stars', glyph: '星', label: () => tx(TOUR_BY_ID.get('stars')!.name) },
  { hash: 'quiz', glyph: '识', label: () => t('quiz_title') },
];

// 捷径里的人物与战役，展卷后先看清全貌，再起步
const SETTLE_MS = 4500;

// 开篇：竖排题名、朱印、水墨远山；地图就绪后可“展卷”，随即开始导览
export default function IntroScreen() {
  const ready = useAtlas((s) => s.ready);
  const failed = useAtlas((s) => s.failed);
  const started = useAtlas((s) => s.started);
  const engine = useEngine();
  const [leaving, setLeaving] = useState(false);
  if (started) return null;

  const enter = (hash?: string) => {
    if (hash) presetLink(hash);
    setLeaving(true);
    window.setTimeout(() => {
      const s = useAtlas.getState();
      s.start();
      // 从分享链接进来时直接停在链接所指的画面，不自动开播
      if (!hasDeepLink()) s.setPlaying(true);
      else if (hash && hash !== 'quiz') {
        window.setTimeout(() => {
          s.setPlaying(true);
          if (!hash.startsWith('r=')) s.setHold(performance.now() + SETTLE_MS);
        }, 0);
      }
    }, 900);
  };

  // 由链接而来：先写明将去往何处
  const entry = captionOf(initialEntry());

  const stats = tf('app_stats', { s: engine?.store.list.length ?? '—', e: EVENTS.length, f: FIGURES.length, w: STOPS, b: BATTLES.length, c: CITIES.length });

  return (
    <div className={`intro${leaving ? ' is-leaving' : ''}`}>
      <InkMountains />
      <div className="intro__tools">
        <SoundToggle />
        <LangToggle />
      </div>
      <div className="intro__body">
        <h1 className="intro__title">
          {t('app_title')}
          <span className="intro__latin">{t('app_latin')}</span>
        </h1>
        <div className="intro__side">
          <span className="intro__seal seal">{t('app_seal')}</span>
          <p className="intro__lead">{t('app_intro')}</p>
        </div>
      </div>
      <div className="intro__foot">
        {entry && (
          <section className="intro__entry">
            <h2>
              <i className="seal">{entry.glyph}</i>
              {entry.title}
            </h2>
            <p className="intro__entry-line">{entry.line}</p>
            <p className="intro__entry-body">{entry.body}</p>
          </section>
        )}
        {failed ? (
          <button className="intro__enter seal" onClick={() => location.reload()}>
            {t('app_retry')}
          </button>
        ) : (
          <button className="intro__enter seal" disabled={!ready} onClick={() => enter()}>
            {ready ? t('app_enter') : `${t('app_loading')}…`}
          </button>
        )}
        <p className="intro__stats" role="status">
          {failed ? t('app_failed') : ready ? stats : ' '}
        </p>
        {!entry && <p className="intro__hint">{t('app_hint')}</p>}
        {!entry && <div className="intro__shortcuts">
          <span>{t('app_shortcuts')}</span>
          {SHORTCUTS.map((c) => (
            <button key={c.hash} className="chip" disabled={!ready} onClick={() => enter(c.hash)}>
              <i className="seal">{c.glyph}</i>
              {c.label()}
            </button>
          ))}
        </div>}
      </div>
      <a className="intro__repo" href={REPO_URL} target="_blank" rel="noreferrer">
        {t('data_repo')} ↗
      </a>
    </div>
  );
}
