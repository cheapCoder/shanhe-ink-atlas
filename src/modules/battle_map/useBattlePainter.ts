import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { useLocale } from '@/locale';
import { BATTLE_BY_ID } from '@/data/battles';
import { useEngine } from '@/modules/map_view/useMapState';
import { makeBattlePainter } from './battlePainter';

// 战役模式下把战线画笔挂到地图特效层；画面只在战役进度变化或镜头移动时重绘
export function useBattlePainter() {
  const engine = useEngine();
  const mode = useAtlas((s) => s.mode);
  const battleId = useAtlas((s) => s.battleId);
  const lang = useLocale((s) => s.lang);
  useEffect(() => {
    const battle = mode === 'battle' && battleId ? BATTLE_BY_ID.get(battleId) : null;
    if (!engine || !battle) return;
    const remove = engine.addPainter(makeBattlePainter(battle));
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.battleStep !== prev.battleStep) engine.kick();
    });
    return () => {
      remove();
      unsub();
    };
  }, [engine, mode, battleId, lang]);
}
