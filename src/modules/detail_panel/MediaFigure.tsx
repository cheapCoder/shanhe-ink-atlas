import { useEffect, useRef, useState } from 'react';
import { t } from '@/locale';
import type { MediaInfo } from '@/types';
import { imageUrl } from '@/data/media';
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
    if (open) dialog.current?.showModal();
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
