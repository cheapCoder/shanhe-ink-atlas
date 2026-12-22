import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { t } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { search, suggestions, type Hit } from './search';
import './finder.css';

// 输入法正在处理的按键。Safari 先结束选字再发出这次回车，只能凭键码认出
const IME_KEY = 229;

// 检索框：一卷横幅自上垂下，边写边找；上下键选择，回车前往
export default function Finder() {
  const open = useAtlas((s) => s.finderOpen);
  return open ? <Sheet /> : null;
}

function Sheet() {
  const { setFinderOpen, setPlaying } = useAtlas.getState();
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const opener = useRef(document.activeElement as HTMLElement | null);
  const ideas = useMemo(() => suggestions(new Date(), Math.random), []);
  const hits = useMemo(() => (query.trim() ? search(query) : ideas), [query, ideas]);

  useEffect(() => {
    // 检索时画面停下来，免得边找边跑
    setPlaying(false);
    input.current?.focus();
    const back = opener.current;
    return () => back?.focus?.({ preventScroll: true });
  }, [setPlaying]);
  useEffect(() => {
    list.current?.querySelector('.is-at')?.scrollIntoView({ block: 'nearest' });
  }, [at, hits]);

  const go = (h: Hit | undefined) => {
    if (!h) return;
    setFinderOpen(false);
    h.go();
  };
  const onKey = (e: KeyboardEvent) => {
    // 输入法选字时的回车与方向键不算
    if (e.nativeEvent.isComposing || e.keyCode === IME_KEY) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setAt((i) => (hits.length ? (i + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(hits[at]);
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      setFinderOpen(false);
    }
  };

  return (
    <div className="finder" onPointerDown={(e) => e.target === e.currentTarget && setFinderOpen(false)}>
      <div className="finder__sheet" role="dialog" aria-modal="true" aria-label={t('find_title')} tabIndex={-1} onKeyDown={onKey} onFocus={(e) => e.target === e.currentTarget && input.current?.focus()}>
        <div className="finder__bar">
          <span className="seal finder__seal">{t('find_glyph')}</span>
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="finder-list"
            aria-activedescendant={hits[at] ? `finder-${at}` : undefined}
            placeholder={t('find_placeholder')}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setAt(0);
            }}
          />
          <button className="finder__close" onClick={() => setFinderOpen(false)} aria-label={t('panel_close')}>
            ×
          </button>
        </div>
        {hits.length === 0 && <p className="finder__empty">{t('events_empty')}</p>}
        <div id="finder-list" className="finder__list" role="listbox" aria-label={t('find_title')} ref={list}>
          {[...new Set(hits.map((h) => h.group))].map((group) => (
            <div key={group} role="group" aria-label={t(group)}>
              <p className="finder__group" role="presentation">
                {t(group)}
              </p>
              {hits.map(
                (h, i) =>
                  h.group === group && (
                    <button key={h.key} id={`finder-${i}`} role="option" aria-selected={i === at} tabIndex={-1} className={`finder__hit${i === at ? ' is-at' : ''}`} onPointerMove={() => setAt(i)} onClick={() => go(h)}>
                      {h.thumb ? <img src={h.thumb} alt="" loading="lazy" /> : <i className="seal">{h.glyph}</i>}
                      <b>{h.title}</b>
                      <span>{h.meta}</span>
                    </button>
                  ),
              )}
            </div>
          ))}
        </div>
        <p className="finder__keys">{t('find_keys')}</p>
      </div>
    </div>
  );
}
