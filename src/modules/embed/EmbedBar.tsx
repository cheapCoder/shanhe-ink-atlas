import { useEffect, useState } from 'react';
import { getLang, t, tf } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { shareUrl } from '@/modules/share/urlState';
import { pathOf } from '@/utils/permalink';
import { EMBED_PLAYS, embedAccepts } from './embed';
import './embed.css';

const HINT_MS = 1400;

// 嵌入模式的题名：点开即到完整的网页，停在同一画面
export default function EmbedBar() {
  const ready = useAtlas((s) => s.ready);
  const [hint, setHint] = useState<'wheel' | 'touch' | null>(null);

  useEffect(() => {
    if (!ready) return;
    const s = useAtlas.getState();
    s.start();
    // 链接所指的画面先套用，再起步；没有写明要播放的就停在那里
    window.setTimeout(() => s.setPlaying(EMBED_PLAYS), 0);
  }, [ready]);

  // 滚轮或单指划过地图时，说明怎样缩放与移动
  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      if (embedAccepts(e) || !(e.target as HTMLElement).closest?.('.map-view')) return;
      setHint(e.type === 'wheel' ? 'wheel' : 'touch');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHint(null), HINT_MS);
    };
    window.addEventListener('wheel', show, { passive: true });
    window.addEventListener('touchmove', show, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('wheel', show);
      window.removeEventListener('touchmove', show);
    };
  }, []);

  return (
    <>
      <a
        className="embed-bar"
        href={pathOf(getLang())}
        target="_blank"
        rel="noopener"
        title={t('embed_open')}
        // 中键、右键与回车打开的，也要是眼前的画面
        onPointerDown={(e) => (e.currentTarget.href = shareUrl())}
        onFocus={(e) => (e.currentTarget.href = shareUrl())}
        onClick={(e) => {
          e.currentTarget.href = shareUrl();
          useAtlas.getState().setPlaying(false);
        }}
      >
        <b>{t('app_title')}</b>
        <span>{t('embed_open')} ↗</span>
      </a>
      {!ready && <p className="embed-wait">{t('app_loading')}…</p>}
      <p className={`embed-hint${hint ? ' is-on' : ''}`} aria-hidden="true">
        {hint === 'touch' ? t('embed_touch') : tf('embed_wheel', { key: /Mac/.test(navigator.userAgent) ? '⌘' : 'Ctrl' })}
      </p>
    </>
  );
}
