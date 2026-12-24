import { useEffect, useRef, useState } from 'react';
import { t } from '@/locale';
import type { MediaInfo } from '@/types';
import { imageUrl } from '@/data/media';
import { useAtlas } from '@/store/useAtlas';
import { holdStill } from '@/modules/playback/usePlayback';
import ImageCredit from './ImageCredit';

interface Props {
  media?: MediaInfo;
  alt: string;
  className?: string;
}

// 条目配图：点开后在画面中央放大。用原生 dialog，焦点与 Esc 由浏览器照管
export default function MediaFigure({ media, alt, className = '' }: Props) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const img = imageUrl(media);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const panel = dialog.current?.closest('.scroll-panel');
    const resume = holdStill();
    return () => {
      resume();
      // 大图盖住面板期间，鼠标移出面板收不到通知；合上后按鼠标此刻的位置重定要不要顺延
      window.setTimeout(() => useAtlas.getState().setHoldPaused(matchMedia('(hover: hover)').matches && !!panel?.matches(':hover')), 50);
    };
  }, [open]);

  if (!img) return null;
  const close = () => dialog.current?.close();
  return (
    <figure className={`panel-figure ${className}`}>
      <button className="panel-figure__open" onClick={() => setOpen(true)} title={t('panel_zoom')} aria-label={`${t('panel_zoom')}: ${alt}`}>
        <img src={img} alt={alt} loading="lazy" width={media?.width} height={media?.height} />
      </button>
      <ImageCredit media={media} />
      {open && (
        // 键盘事件止于此处，免得左右键、空格同时拨动身后的画面
        <dialog ref={dialog} className="lightbox" aria-label={alt} onClose={() => setOpen(false)} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="lightbox__mount">
            <button className="lightbox__close" onClick={close} aria-label={t('panel_close')}>
              ×
            </button>
            <img src={img} alt={alt} width={media?.width} height={media?.height} onClick={close} />
            <p className="lightbox__title">{alt}</p>
            <ImageCredit media={media} />
          </div>
        </dialog>
      )}
    </figure>
  );
}
