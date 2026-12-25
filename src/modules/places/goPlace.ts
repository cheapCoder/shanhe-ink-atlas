// 去看一座名城或一条古道：年份挪到它存在的时候，镜头移过去。各处入口（检索、大事卡、链接）共用
import type { City, Corridor } from '@/types';
import { useAtlas, YEAR_MAX } from '@/store/useAtlas';
import { CITY_BY_ID } from '@/data/cities';
import { CORRIDOR_BY_ID } from '@/data/corridors';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { t } from '@/locale';
import { formatRange, formatYear } from '@/utils/year';

const within = (year: number, from: number, to: number) => Math.max(from, Math.min(to, year));

// 离 year 最近的可看之年；毁弃的城市停在毁弃前一年
export const cityYear = (c: City, year: number): number => within(year, c.founded, c.ruined === undefined ? YEAR_MAX : c.ruined - 1);

export const corridorYear = (c: Corridor, year: number): number => within(year, c.from, c.to ?? YEAR_MAX);

// 起讫年份，延续到今天的写“至今”
export const formatSpan = (from: number, to = YEAR_MAX): string => (to >= YEAR_MAX ? `${formatYear(from)}${t('year_since')}` : formatRange(from, to));

// 人物与战役模式里地图让给行迹与战线，不标名城与古道
export const showsPlaces = (mode: string) => mode !== 'figure' && mode !== 'battle';

function browse() {
  const s = useAtlas.getState();
  if (!showsPlaces(s.mode)) s.setMode('overview');
  return s;
}

export function goCity(id: string, year = useAtlas.getState().year) {
  const c = CITY_BY_ID.get(id)!;
  const s = browse();
  s.openCity(id);
  s.setYear(cityYear(c, year));
  getMapEngine()?.flyTo(c.coord, 4.4, 1600);
}

export function goCorridor(id: string, year = useAtlas.getState().year) {
  const c = CORRIDOR_BY_ID.get(id)!;
  const s = browse();
  s.openCorridor(id);
  s.setYear(corridorYear(c, year));
  getMapEngine()?.flyToBounds(c.paths.flat(), 4, 1600);
}
