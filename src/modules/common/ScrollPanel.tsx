import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { t } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import '@/styles/panels.css';

interface Props {
  side: 'left' | 'right';
  label: string;
  onClose?: () => void;
  // 读者把鼠标移入或触摸面板时，导览的停驻顺延（读完再走）
  holdWhileReading?: boolean;
  children: ReactNode;
}

const TOUCH_GRACE_MS = 3500;

// 挂轴面板外壳：上下轴杆 + 绫边 + 画心；内容更换时由调用方以 key 触发重新展卷
export default function ScrollPanel({ side, label, onClose, holdWhileReading, children }: Props) {
  const timer = useRef(0);
  const folded = useAtlas((s) => s.sheetFolded);
  const setPaused = (paused: boolean) => {
    window.clearTimeout(timer.current);
    if (holdWhileReading) useAtlas.getState().setHoldPaused(paused);
  };

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    if (holdWhileReading) useAtlas.getState().setHoldPaused(false);
  }, [holdWhileReading]);

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    setPaused(true);
    timer.current = window.setTimeout(() => setPaused(false), TOUCH_GRACE_MS);
  };

  return (
    <aside
      className={`scroll-panel scroll-panel--${side}${folded ? ' is-folded' : ''}`}
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
      onPointerDown={onDown}
    >
      <div className="scroll-panel__rod" />
      {/* 窄屏：轻点把手，挂轴收拢成一条，露出地图 */}
      <button className="scroll-panel__handle" aria-expanded={!folded} aria-label={t(folded ? 'panel_unfold' : 'panel_fold')} onClick={() => useAtlas.getState().setSheetFolded(!folded)}>
        <i />
        {folded && <span>{label}</span>}
      </button>
      <div className="scroll-panel__body">
        {onClose && (
          <button className="scroll-panel__close" onClick={onClose} aria-label={t('panel_close')} title={t('panel_close')}>
            ×
          </button>
        )}
        <div className="scroll-panel__paper">{children}</div>
      </div>
      <div className="scroll-panel__rod" />
    </aside>
  );
}
