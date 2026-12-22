import { useEffect, useMemo, useRef, useState } from 'react';
import { t } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { currentScene } from './caption';
import { embedCode } from '@/modules/embed/embed';
import { shareUrl } from './urlState';
import './share.css';

type Card = { file: File; url: string } | 'painting' | 'failed';

// 分享：把眼前的画面画成一张带题记与二维码的画片，也可只取链接
export default function ShareSheet() {
  const open = useAtlas((s) => s.shareOpen);
  return open ? <Sheet /> : null;
}

function Sheet() {
  const { setShareOpen, setPlaying } = useAtlas.getState();
  const [card, setCard] = useState<Card>('painting');
  const [copied, setCopied] = useState<'link' | 'embed' | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef(document.activeElement as HTMLElement | null);
  const link = useMemo(shareUrl, []);
  const [shown, setShown] = useState(link);
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPlaying(false);
    close.current?.focus();
    const back = opener.current;
    return () => back?.focus?.({ preventScroll: true });
  }, [setPlaying]);

  useEffect(() => {
    let dropped = false;
    let made = '';
    // 作画的代码与二维码编码器用到时才取
    void import('./card')
      .then((m) => m.paintCard())
      .then((blob) => {
        if (dropped) return;
        if (!blob) return setCard('failed');
        const name = `${t('app_title')} ${currentScene().title}`.replace(/[\\/:*?"<>|·\s]+/g, '-');
        made = URL.createObjectURL(blob);
        setCard({ file: new File([blob], `${name}.jpg`, { type: blob.type }), url: made });
      })
      .catch(() => dropped || setCard('failed'));
    return () => {
      dropped = true;
      if (made) URL.revokeObjectURL(made);
    };
  }, []);

  const copy = async (what: 'link' | 'embed') => {
    const text = what === 'link' ? link : embedCode(link, `${currentScene().title} · ${t('app_title')}`);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // 不许写剪贴板时（非 HTTPS、应用内浏览器），把文字放进下方的框里选中，改用旧接口；再不行读者可以自己复制
      setShown(text);
      await new Promise(requestAnimationFrame);
      box.current?.focus();
      box.current?.select();
      if (!document.execCommand('copy')) return;
    }
    setCopied(what);
    window.setTimeout(() => setCopied(null), 1800);
  };
  const ready = typeof card === 'object' ? card : null;
  const canSend = ready !== null && !!navigator.canShare?.({ files: [ready.file] });

  return (
    <div className="share" onPointerDown={(e) => e.target === e.currentTarget && setShareOpen(false)}>
      <div className="share__sheet" role="dialog" aria-modal="true" aria-label={t('share_title')} tabIndex={-1} onKeyDown={(e) => e.key === 'Escape' && setShareOpen(false)}>
        <div className="share__card" aria-live="polite">
          {ready ? <img src={ready.url} alt={t('share_title')} /> : <p className={card === 'painting' ? 'is-painting' : ''}>{t(card === 'failed' ? 'share_failed' : 'share_painting')}</p>}
        </div>
        <div className="share__side">
          <h2 className="brush-title">{t('share_title')}</h2>
          <p>{t('share_hint')}</p>
          {ready ? (
            <a className="ink-button" href={ready.url} download={ready.file.name}>
              {t('share_save')}
            </a>
          ) : (
            <button className="ink-button" disabled>
              {t('share_save')}
            </button>
          )}
          {canSend && (
            <button className="ink-button ink-button--ghost" onClick={() => void navigator.share({ files: [ready!.file], url: link }).catch(() => undefined)}>
              {t('share_send')}
            </button>
          )}
          <button className="ink-button ink-button--ghost" onClick={() => void copy('link')}>
            {copied === 'link' ? `✓ ${t('share_copied')}` : t('share_copy')}
          </button>
          <button className="ink-button ink-button--ghost" onClick={() => void copy('embed')}>
            {copied === 'embed' ? `✓ ${t('share_embed_copied')}` : t('share_embed')}
          </button>
          <input ref={box} className="share__link latin" readOnly value={shown} aria-label={t('share_copy')} onFocus={(e) => e.target.select()} />
        </div>
        <button ref={close} className="scroll-panel__close share__close" aria-label={t('share_close')} onClick={() => setShareOpen(false)}>
          ×
        </button>
      </div>
    </div>
  );
}
