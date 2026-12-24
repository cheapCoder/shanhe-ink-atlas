import { useAtlas } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { BATTLE_BY_ID } from '@/data/battles';
import { CHRONOLOGIES } from '@/data/chronology';

export interface Chrono {
  id: string;
  // 正随所看的国家、人物或战役切换，此时不可自选
  locked: boolean;
  // 读者固定了某一国的年表
  pinned: boolean;
}

// 最近一次随大事切到的国家：导览途经未归属某国的大事时，年表停在原处，不来回跳动
let followed = 'china';

// 时间轴第二行与顶部纪年显示哪一国的年表：
// 疆域模式随所选国家，人物、战役模式随其所属的国家；浏览大事时随大事所在的国家，读者也可固定为某一国
export function useChrono(): Chrono {
  const mode = useAtlas((s) => s.mode);
  const lineageId = useAtlas((s) => s.lineageId);
  const figureId = useAtlas((s) => s.figureId);
  const battleId = useAtlas((s) => s.battleId);
  const eventId = useAtlas((s) => s.eventId);
  const pin = useAtlas((s) => s.chronoPin);
  const own =
    mode === 'territory'
      ? lineageId
      : mode === 'figure'
        ? figureId && FIGURE_BY_ID.get(figureId)?.lineage
        : mode === 'battle'
          ? battleId && BATTLE_BY_ID.get(battleId)?.lineage
          : null;
  if (own && CHRONOLOGIES[own]) return { id: own, locked: true, pinned: false };
  if (pin && CHRONOLOGIES[pin]) return { id: pin, locked: false, pinned: true };
  const event = eventId ? EVENT_BY_ID.get(eventId)?.lineage : undefined;
  if (event && CHRONOLOGIES[event]) followed = event;
  return { id: followed, locked: false, pinned: false };
}
