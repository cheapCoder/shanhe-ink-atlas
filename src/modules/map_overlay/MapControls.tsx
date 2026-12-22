import { t } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { getMapEngine } from '@/modules/map_view/mapBus';
import './mapOverlay.css';

// 右下角：缩放、复位与分享当前画面
export default function MapControls() {
  const setShareOpen = useAtlas((s) => s.setShareOpen);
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
      <button title={t('share_title')} aria-label={t('share_title')} onClick={() => setShareOpen(true)}>
        {t('share_glyph')}
      </button>
    </div>
  );
}
