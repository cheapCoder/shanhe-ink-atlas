// 全局数据类型。年份约定：负数为公元前（-221 即公元前 221 年），无公元 0 年
export type LonLat = [number, number];

// 界面语言与双语文案：内容数据把两种语言写在一处，新增条目时一并提供
export type Lang = 'zh' | 'en';

export interface Text {
  zh: string;
  en: string;
}

export type Mode = 'overview' | 'territory' | 'figure' | 'battle' | 'events';

export type EventCategory = 'war' | 'politics' | 'culture' | 'science' | 'religion' | 'exploration' | 'disaster' | 'economy';

// 事件/人物动画精灵：每种对应一套水墨 SVG 动画
export type SpriteKind =
  | 'battle' | 'ship' | 'horse' | 'seal' | 'scroll' | 'fire' | 'wall' | 'temple' | 'crown' | 'pyramid'
  | 'steam' | 'rocket' | 'plague' | 'volcano' | 'printing' | 'atom' | 'flag' | 'walker' | 'camel' | 'cannon'
  | 'mushroom' | 'wreath' | 'galley' | 'galleon' | 'steamer' | 'airship' | 'plane';

export interface WikiRef {
  zh: string;
  en: string;
}

// importance：3 为改变世界格局的转折（导览“精要”即停驻），2 为重要大事，1 为值得一记
export interface HistoryEvent {
  id: string;
  title: Text;
  year: number;
  endYear?: number;
  approx?: boolean;
  date?: string;
  place: Text;
  coord: LonLat;
  category: EventCategory;
  sprite: SpriteKind;
  importance: 1 | 2 | 3;
  summary: Text;
  figures?: string[];
  lineage?: string;
  zoom?: number;
  wiki: WikiRef;
}

// 行迹站点：note 为一句话标题，detail 为两三句讲解；
// event 关联一则大事（沿用其配图并可跳转），wiki 为配图与延伸阅读所依据的条目
export interface Waypoint {
  year: number;
  coord: LonLat;
  place: Text;
  note: Text;
  detail?: Text;
  via?: LonLat[];
  sea?: boolean;
  air?: boolean;
  event?: string;
  wiki?: WikiRef;
}

export type Region = 'china' | 'east-asia' | 'south-asia' | 'central-asia' | 'west-asia' | 'europe' | 'africa' | 'americas';

// lineage：人物所属的国家谱系，人物模式下时间轴据此显示该国纪年
export interface Figure {
  id: string;
  name: Text;
  birth: number;
  death: number;
  approx?: boolean;
  title: Text;
  region: Region;
  lineage?: string;
  summary: Text;
  sprite: SpriteKind;
  // 渡海所乘的船，省略则按年代与地域推定（见 figure_route/vehicle.ts）
  vessel?: 'ship' | 'galley' | 'galleon' | 'steamer';
  route: Waypoint[];
  wiki: WikiRef;
}

// 战役：交战双方与按时间排列的战局阶段。
// 战线按点列记录，沿记录方向的左侧为甲方（sides[0]，朱色），右侧为乙方（sides[1]，花青）；
// 相邻两个阶段的战线段数相同时，播放中战线由前一阶段平滑推移到后一阶段，否则淡出淡入
export interface BattleSide {
  name: Text;
}

// 战地纪事的种类：会战、围城、登陆、攻克、渡河、会师、议和与停战
export type BattleSiteKind = 'battle' | 'siege' | 'landing' | 'capture' | 'crossing' | 'junction' | 'treaty';

// 战地纪事：标在地图上的一处战事。side 为主动的一方（决定印色），议和等双方之事可省；
// event 关联纪事中的一则大事，wiki 为延伸阅读与配图所依据的条目
export interface BattleSite {
  kind: BattleSiteKind;
  side?: 0 | 1;
  coord: LonLat;
  date?: string;
  name: Text;
  note: Text;
  event?: string;
  wiki?: WikiRef;
}

// 攻势：一方的进军方向，点列自出发地至兵锋所及；sea 为渡海、登陆。
// strength 为起点与终点处的兵力（人），给出时箭杆按兵力定宽，仿米纳德流图，中间按路程线性变化
export interface BattleThrust {
  side: 0 | 1;
  path: LonLat[];
  sea?: boolean;
  strength?: [number, number];
}

// 战局阶段：front 为该阶段结束时的战线（可分数段，可省），thrusts 为促成这一局面的攻势
export interface BattlePhase {
  year: number;
  date?: string;
  title: Text;
  detail: Text;
  front?: LonLat[][];
  thrusts?: BattleThrust[];
  sites?: BattleSite[];
  wiki?: WikiRef;
}

export interface Battle {
  id: string;
  name: Text;
  from: number;
  to: number;
  place: Text;
  region: Region;
  lineage?: string;
  sides: [BattleSide, BattleSide];
  summary: Text;
  sprite: SpriteKind;
  // 战线依据：绘制战线时参照的资料与取舍说明
  basis: Text;
  event?: string;
  phases: BattlePhase[];
  wiki: WikiRef;
}

// 名城：names 按起用年份排列，第一个是建城时的名称；capital 为作为都城的时段；
// rank：3 世界名城，2 区域中心，1 放大后才显示；ruined 为毁弃之年
export interface CityName {
  from: number;
  name: Text;
}

export interface CapitalSpan {
  from: number;
  to: number;
  of: Text;
}

export interface City {
  id: string;
  coord: LonLat;
  rank: 1 | 2 | 3;
  founded: number;
  approx?: boolean;
  ruined?: number;
  names: CityName[];
  capital?: CapitalSpan[];
  summary: Text;
  lineage?: string;
  wiki: WikiRef;
}

// 在位者：eras 为年号表；epoch 为在位纪年的起算之年，与 from 不同时才写
export interface EraName {
  from: number;
  name: Text;
}

export interface Reign {
  from: number;
  to: number;
  epoch?: number;
  approx?: boolean;
  name: Text;
  eras?: EraName[];
}

// 古道与工程线：to 省略表示沿用至今，paths 为若干条折线
export type CorridorKind = 'road' | 'sea' | 'wall' | 'canal' | 'rail';

export interface Corridor {
  id: string;
  name: Text;
  kind: CorridorKind;
  from: number;
  to?: number;
  approx?: boolean;
  paths: LonLat[][];
  summary: Text;
  wiki: WikiRef;
}

export interface LineageMember {
  from: number;
  to: number;
  names: string[];
  related?: string[];
  dependents?: boolean;
  label: Text;
}

export interface Lineage {
  id: string;
  name: Text;
  color: string;
  // 从列表选中时先看哪一年；省略则为本体疆域最大的一年
  showcase?: number;
  members: LineageMember[];
  note?: Text;
}

// 由 scripts/fetch_wiki.mjs 生成：图片、维基条目链接与 Wikidata 校验信息
export interface MediaInfo {
  image?: string;
  thumb?: string;
  width?: number;
  height?: number;
  credit?: string;
  license?: string;
  filePage?: string;
  zhUrl?: string;
  enUrl?: string;
  wikidata?: string;
}

export interface SnapshotMeta {
  year: number;
  file: string;
  count: number;
  synthetic: boolean;
  base?: number;
  note?: string;
  noteEn?: string;
  source?: string;
}

// target：被处理的政权或地区；“借用”一类的校勘里是所借切片的年份，“单列”一类的没有这一项
export interface Correction {
  year: number;
  op: string;
  target?: string | number;
  result?: string; // 删去的政权没有结果
  note: string;
  noteEn?: string;
  source: string;
}
