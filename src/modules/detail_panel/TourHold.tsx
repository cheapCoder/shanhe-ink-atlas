import { t, tf } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { currentPlan } from '@/modules/playback/tour';
import { skipStop } from '@/modules/playback/usePlayback';
import './detailPanel.css';

// 导览停驻时的朱砂进度线与“继续前行”，可提前结束停驻；读者把鼠标移入卡片时进度停住，
// 选了手动翻页时没有进度线。大事导览另有第几则与前后跳站
export default function TourHold() {
  const held = useAtlas((s) => s.holdUntil !== null);
  const span = useAtlas((s) => s.holdSpan);
  const paused = useAtlas((s) => s.holdPaused);
  const playing = useAtlas((s) => s.playing);
  const overview = useAtlas((s) => s.mode === 'overview');
  const eventId = useAtlas((s) => s.eventId);
  if (!playing || !held) return null;
  const manual = !Number.isFinite(span);
  const { stops } = currentPlan();
  const at = overview ? stops.findIndex((e) => e.id === eventId) : -1;
  return (
    <div className={`tour-hold${paused ? ' is-paused' : ''}`}>
      <div className="tour-hold__line">
        {manual ? <span className="tour-hold__track" /> : <span key={span} className="tour-hold__bar" style={{ animationDuration: `${Math.max(1, span)}ms` }} />}
        {(manual || paused) && <span className="tour-hold__note">{t(manual ? 'tour_manual' : 'tour_paused')}</span>}
      </div>
      <div className="tour-hold__row">
        {at >= 0 && (
          <>
            <button className="tour-hold__skip" disabled={at === 0} title={t('tour_prev')} aria-label={t('tour_prev')} onClick={() => skipStop(-1)}>
              ‹
            </button>
            <span className="tour-hold__count latin">{tf('tour_progress', { i: at + 1, n: stops.length })}</span>
          </>
        )}
        <button className="ink-button ink-button--ghost" onClick={() => useAtlas.getState().setHold(performance.now())}>
          {t('panel_continue')} ›
        </button>
      </div>
    </div>
  );
}
