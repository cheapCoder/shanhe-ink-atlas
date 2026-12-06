import { useAtlas } from '@/store/useAtlas';
import { FIGURE_BY_ID } from '@/data/figures';
import { BATTLE_BY_ID } from '@/data/battles';
import { CHRONOLOGIES } from '@/data/chronology';

// 时间轴第二行与顶部纪年显示哪一国的年表：
// 疆域模式随所选国家，人物模式随人物所属的国家，战役模式随战役所属的国家，其余情况用读者自己挑选的一国
export function useChrono(): { id: string; auto: boolean } {
  const mode = useAtlas((s) => s.mode);
  const lineageId = useAtlas((s) => s.lineageId);
  const figureId = useAtlas((s) => s.figureId);
  const battleId = useAtlas((s) => s.battleId);
  const picked = useAtlas((s) => s.chronoId);
  if (mode === 'territory' && lineageId && CHRONOLOGIES[lineageId]) return { id: lineageId, auto: true };
  const figureLineage = mode === 'figure' && figureId ? FIGURE_BY_ID.get(figureId)?.lineage : undefined;
  if (figureLineage && CHRONOLOGIES[figureLineage]) return { id: figureLineage, auto: true };
  const battleLineage = mode === 'battle' && battleId ? BATTLE_BY_ID.get(battleId)?.lineage : undefined;
  if (battleLineage && CHRONOLOGIES[battleLineage]) return { id: battleLineage, auto: true };
  return { id: CHRONOLOGIES[picked] ? picked : 'china', auto: false };
}
