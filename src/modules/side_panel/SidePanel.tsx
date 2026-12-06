import { t, type LocaleKey } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import ScrollPanel from '@/modules/common/ScrollPanel';
import CountryList from '@/modules/territory/CountryList';
import FigureList from './FigureList';
import EventList from './EventList';
import BattleList from '@/modules/battle_map/BattleList';

// 左侧挂轴：疆域、人物、战役、纪事四种模式各自的检索列表；纵览模式不占画面
export default function SidePanel() {
  const mode = useAtlas((s) => s.mode);
  const open = useAtlas((s) => s.panelOpen);
  const setPanelOpen = useAtlas((s) => s.setPanelOpen);
  if (mode === 'overview' || !open) return null;
  return (
    <ScrollPanel key={mode} side="left" label={t(`mode_${mode}` as LocaleKey)} onClose={() => setPanelOpen(false)}>
      {mode === 'territory' && <CountryList />}
      {mode === 'figure' && <FigureList />}
      {mode === 'battle' && <BattleList />}
      {mode === 'events' && <EventList />}
    </ScrollPanel>
  );
}
