// 历史名城，按地区分文件存放；撰写约定见 docs/content-guide.md
import type { City, LonLat, Text } from '../../types.ts';
import { CITIES_CHINA } from './china.ts';
import { CITIES_ASIA } from './asia.ts';
import { CITIES_WEST_ASIA_AFRICA } from './west_asia_africa.ts';
import { CITIES_EUROPE } from './europe.ts';
import { CITIES_AMERICAS_OCEANIA } from './americas_oceania.ts';

export const CITIES: City[] = [...CITIES_CHINA, ...CITIES_ASIA, ...CITIES_WEST_ASIA_AFRICA, ...CITIES_EUROPE, ...CITIES_AMERICAS_OCEANIA];

export const CITY_BY_ID = new Map(CITIES.map((c) => [c.id, c]));

// 某年的城名：取起用年份不晚于该年的最后一个名称（建城之前返回第一个名称）
export function cityNameAt(c: City, year: number): Text {
  let name = c.names[0].name;
  for (const n of c.names) if (n.from <= year) name = n.name;
  return name;
}

export const isCapital = (c: City, year: number): boolean => c.capital?.some((s) => year >= s.from && year <= s.to) ?? false;

// 某年某地所在的名城：25 公里以内、当时还在的最近一座；没有时才取 8 公里以内的遗址
const NEAR_KM = 25;
const RUIN_KM = 8;

const KM_PER_DEG = 111.2;

export function cityAt(at: LonLat, year: number): City | null {
  let best: City | null = null;
  let least = Infinity;
  for (const city of CITIES) {
    const dLat = (city.coord[1] - at[1]) * KM_PER_DEG;
    if (Math.abs(dLat) > NEAR_KM || city.founded > year) continue;
    const km = Math.hypot(dLat, (city.coord[0] - at[0]) * KM_PER_DEG * Math.cos((at[1] * Math.PI) / 180));
    const ruined = city.ruined !== undefined && year > city.ruined;
    if (km > (ruined ? RUIN_KM : NEAR_KM)) continue;
    // 遗址一律排在还在的城之后
    const order = ruined ? NEAR_KM + km : km;
    if (order < least) [best, least] = [city, order];
  }
  return best;
}
