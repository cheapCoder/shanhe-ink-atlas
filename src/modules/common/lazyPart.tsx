import { useCallback, useEffect, useState, type ComponentType } from 'react';
import { createPortal } from 'react-dom';
import { t } from '@/locale';

// 用到时才下载的界面。取不到时（断网，或网站更新后旧页面要的文件已不在）给出说明与重试，不牵连整个界面。
// 联网时重试仍取不到，多半是页面旧了，重新载入即可——眼前的画面记在网址里
export function lazyPart<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  return function Part({ onGiveUp, ...props }: P & { onGiveUp: () => void }) {
    const [part, setPart] = useState<{ View: ComponentType<P> } | 'failed' | null>(null);
    const fetchPart = useCallback((again: boolean) => {
      setPart(null);
      load().then(
        (m) => setPart({ View: m.default }),
        () => {
          if (again && navigator.onLine) location.reload();
          else setPart('failed');
        },
      );
    }, []);
    useEffect(() => fetchPart(false), [fetchPart]);

    if (!part) return null;
    if (part !== 'failed') return <part.View {...(props as unknown as P)} />;
    // 移到最外层，免得困在面板的叠放次序里
    return createPortal(
      <div className="part-failed" role="alert">
        <p>{t('part_failed')}</p>
        <button className="ink-button" onClick={() => fetchPart(true)}>
          {t('app_retry')}
        </button>
        <button className="ink-button ink-button--ghost" onClick={onGiveUp}>
          {t('panel_close')}
        </button>
      </div>,
      document.querySelector('.app') ?? document.body,
    );
  };
}
