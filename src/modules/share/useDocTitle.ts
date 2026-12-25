// 浏览器标签页的标题随所看的条目变化，收藏与历史记录里认得出是哪一页
import { useEffect } from 'react';
import { t, useLocale } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { currentScene } from './caption';

export function useDocTitle() {
  const lang = useLocale((s) => s.lang);
  const key = useAtlas((s) => (s.started ? [s.mode, s.eventId, s.figureId, s.lineageId, s.battleId, s.cityId, s.corridorId].join('|') : null));
  useEffect(() => {
    if (key === null) return;
    const s = useAtlas.getState();
    const chosen = s.cityId ?? s.corridorId ?? (s.mode === 'figure' ? s.figureId : s.mode === 'battle' ? s.battleId : s.mode === 'territory' ? s.lineageId : s.eventId);
    document.title = chosen ? `${currentScene().title} · ${t('app_title')}` : t('app_doc_title');
  }, [key, lang]);
}
