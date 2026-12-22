import { t } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { useCenter } from '@/store/useCenter';
import { getMapEngine } from '@/modules/map_view/mapBus';
import './mapOverlay.css';

// 右下角：缩放、复位、世界图的居中方式与分享当前画面
export default function MapControls() {
  const setShareOpen = useAtlas((s) => s.setShareOpen);
  const { center, choose } = useCenter();
  const recenter = t(center === 'pacific' ? 'map_center_atlantic' : 'map_center_pacific');
  return (
    <div className="map-controls">
      <button title={t('map_zoom_in')} aria-label={t('map_zoom_in')} onClick={() => getMapEngine()?.zoomBy(1.8)}>
        ＋
      </button>
      <button title={t('map_zoom_out')} aria-label={t('map_zoom_out')} onClick={() => getMapEngine()?.zoomBy(1 / 1.8)}>
        －
      </button>
      <button title={t('map_reset')} aria-label={t('map_reset')} onClick={() => getMapEngine()?.resetView()}>
        ◎
      </button>
      <button title={recenter} aria-label={recenter} onClick={() => choose(center === 'pacific' ? 'atlantic' : 'pacific')}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5v17M3.5 12h17" />
          <path d={center === 'pacific' ? 'M12 3.5c-5.4 4.6-5.4 12.4 0 17' : 'M12 3.5c5.4 4.6 5.4 12.4 0 17'} />
        </svg>
      </button>
      <button title={t('share_title')} aria-label={t('share_title')} onClick={() => setShareOpen(true)}>
        {t('share_glyph')}
      </button>
    </div>
  );
}
