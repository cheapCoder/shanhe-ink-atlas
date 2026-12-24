import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { t, tf, tx } from '@/locale';
import type { Lineage } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import type { AreaPoint } from '@/modules/territory/lineage';
import { FILM_H, FILM_W, recordFilm, type Progress } from './film';
import '@/modules/share/share.css';
import './film.css';

type State = Progress | { stage: 'done'; file: File; url: string } | { stage: 'failed' };

// 录短片：左边放映，右边是进度；录成后可以回看、保存、转发
export default function FilmSheet({ lineage, points, onClose }: { lineage: Lineage; points: AreaPoint[]; onClose: () => void }) {
  const [state, setState] = useState<State>({ stage: 'gather', done: 0 });
  const canvas = useRef<HTMLCanvasElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const abort = new AbortController();
    const opener = document.activeElement as HTMLElement | null;
    let url = '';
    useAtlas.getState().setPlaying(false);
    close.current?.focus();
    recordFilm(canvas.current!, lineage, points, (p) => abort.signal.aborted || setState(p), abort.signal)
      .then((blob) => {
        if (abort.signal.aborted) return;
        if (!blob?.size) return setState({ stage: 'failed' });
        const name = `${t('app_title')} ${tx(lineage.name)}`.replace(/[\\/:*?"<>|·\s]+/g, '-');
        url = URL.createObjectURL(blob);
        setState({ stage: 'done', url, file: new File([blob], `${name}.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`, { type: blob.type }) });
      })
      .catch(() => abort.signal.aborted || setState({ stage: 'failed' }));
    return () => {
      abort.abort();
      if (url) URL.revokeObjectURL(url);
      opener?.focus?.({ preventScroll: true });
    };
  }, [lineage, points]);

  const done = state.stage === 'done' ? state : null;
  const canSend = done !== null && !!navigator.canShare?.({ files: [done.file] });
  // 放映与回看时，空格、方向键不再驱动底下的地图
  return createPortal(
    <div className="share" onPointerDown={(e) => e.target === e.currentTarget && done && onClose()}>
      <div
        className="share__sheet"
        role="dialog"
        aria-modal="true"
        aria-label={t('film_title')}
        tabIndex={-1}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === 'Escape') onClose();
        }}
      >
        <div className="share__card film__screen" style={{ aspectRatio: `${FILM_W} / ${FILM_H}` }}>
          {done ? <video src={done.url} controls autoPlay loop playsInline /> : <canvas ref={canvas} className={state.stage === 'roll' ? 'is-rolling' : ''} />}
          {state.stage === 'gather' && <p className="is-painting">{t('film_gather')}</p>}
          {state.stage === 'failed' && <p>{t('film_failed')}</p>}
        </div>
        <div className="share__side">
          <h2 className="brush-title">{t('film_title')}</h2>
          <p>{tf('film_hint', { n: points.length })}</p>
          {(state.stage === 'gather' || state.stage === 'roll') && (
            <div className="film__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(state.done * 100)} aria-label={t(state.stage === 'gather' ? 'film_gather' : 'film_roll')}>
              <i style={{ transform: `scaleX(${state.done})` }} />
              <span>{t(state.stage === 'gather' ? 'film_gather' : 'film_roll')}</span>
            </div>
          )}
          {done && (
            <a className="ink-button" href={done.url} download={done.file.name}>
              {t('film_save')}
            </a>
          )}
          {canSend && (
            <button className="ink-button ink-button--ghost" onClick={() => void navigator.share({ files: [done!.file] }).catch(() => undefined)}>
              {t('share_send')}
            </button>
          )}
        </div>
        <button ref={close} className="scroll-panel__close share__close" aria-label={t('share_close')} onClick={onClose}>
          ×
        </button>
      </div>
    </div>,
    document.querySelector('.app') ?? document.body,
  );
}
