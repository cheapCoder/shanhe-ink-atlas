// 全局状态：当前年份、播放、模式、选中项与各模式的播放进度
import { create } from 'zustand';
import { EMBED } from '@/modules/embed/embed';
import type { Mode } from '@/types';

export const YEAR_MIN = -3200;
export const YEAR_MAX = 2025;

export type Speed = 0.5 | 1 | 2;

// 导览详略：1 精要（只停重要度 3）、2 详览（重要度 2 及以上）、3 全览
export type TourDepth = 1 | 2 | 3;

// 导览路线：'' 为通史（按详略三档），'t:专题' 为专题路线，'l:谱系' 为一国之史
export type RouteId = string;

interface Prefs {
  speed: Speed;
  tour: boolean;
  tourDepth: TourDepth;
  // 停驻后不自动前行，由读者读完再点“继续”
  tourManual: boolean;
  // 时间轴固定显示哪一国的年表；null 为随画面切换
  chronoPin: string | null;
  sound: boolean;
  // 地图上是否标出名城、古道
  showCities: boolean;
  showCorridors: boolean;
}

const PREFS_KEY = 'shanhe.prefs';
const DEFAULT_PREFS: Prefs = { speed: 1, tour: true, tourDepth: 1, tourManual: false, chronoPin: null, sound: !EMBED, showCities: true, showCorridors: true };

function loadPrefs(): Prefs {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}') as Partial<Prefs>;
    return {
      speed: saved.speed === 0.5 || saved.speed === 2 ? saved.speed : 1,
      tour: typeof saved.tour === 'boolean' ? saved.tour : DEFAULT_PREFS.tour,
      tourDepth: saved.tourDepth === 2 || saved.tourDepth === 3 ? saved.tourDepth : 1,
      tourManual: saved.tourManual === true,
      chronoPin: typeof saved.chronoPin === 'string' ? saved.chronoPin : null,
      sound: typeof saved.sound === 'boolean' && !EMBED ? saved.sound : DEFAULT_PREFS.sound,
      showCities: typeof saved.showCities === 'boolean' ? saved.showCities : DEFAULT_PREFS.showCities,
      showCorridors: typeof saved.showCorridors === 'boolean' ? saved.showCorridors : DEFAULT_PREFS.showCorridors,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

interface AtlasState extends Prefs {
  year: number;
  routeId: RouteId;
  playing: boolean;
  mode: Mode;
  eventId: string | null;
  figureId: string | null;
  lineageId: string | null;
  battleId: string | null;
  // 大事、名城、古道的详情卡同时只开一张
  cityId: string | null;
  corridorId: string | null;
  // 停驻：截止时刻（0 为读者要求立即继续）、总时长（供进度线使用）与是否因读者正在阅读而暂停
  holdUntil: number | null;
  holdSpan: number;
  holdPaused: boolean;
  routeStep: number;
  // 战役进度：整数为停在某一阶段，小数为两阶段之间的推移；siteFocus 为地图上点开的一处战地纪事
  battleStep: number;
  siteFocus: number | null;
  started: boolean;
  ready: boolean;
  // 底图或切片目录没取到，地图无从展开
  failed: boolean;
  notesOpen: boolean;
  finderOpen: boolean;
  shareOpen: boolean;
  panelOpen: boolean;
  // 窄屏上底部挂轴是否收拢成一条
  sheetFolded: boolean;
  setYear: (year: number) => void;
  setPlaying: (playing: boolean) => void;
  togglePlay: () => void;
  setSpeed: (speed: Speed) => void;
  setTour: (tour: boolean) => void;
  setTourDepth: (depth: TourDepth) => void;
  setTourManual: (manual: boolean) => void;
  setRouteId: (id: RouteId) => void;
  setChronoPin: (id: string | null) => void;
  setSound: (sound: boolean) => void;
  setShowCities: (show: boolean) => void;
  setShowCorridors: (show: boolean) => void;
  setMode: (mode: Mode) => void;
  openEvent: (id: string | null) => void;
  openFigure: (id: string | null) => void;
  openLineage: (id: string | null) => void;
  openBattle: (id: string | null) => void;
  openCity: (id: string | null) => void;
  openCorridor: (id: string | null) => void;
  setHold: (until: number | null) => void;
  releaseHold: () => void;
  shiftHold: (ms: number) => void;
  setHoldPaused: (paused: boolean) => void;
  setRouteStep: (step: number) => void;
  setBattleStep: (step: number) => void;
  setSiteFocus: (index: number | null) => void;
  start: () => void;
  setReady: (ready: boolean) => void;
  setFailed: (failed: boolean) => void;
  setNotesOpen: (open: boolean) => void;
  setShareOpen: (shareOpen: boolean) => void;
  setFinderOpen: (open: boolean) => void;
  setPanelOpen: (open: boolean) => void;
  setSheetFolded: (folded: boolean) => void;
}

const NO_PLACE = { cityId: null, corridorId: null };

const clampYear = (y: number) => Math.min(YEAR_MAX, Math.max(YEAR_MIN, y));

export const useAtlas = create<AtlasState>((set) => ({
  ...loadPrefs(),
  year: YEAR_MIN,
  routeId: '',
  playing: false,
  mode: 'overview',
  eventId: null,
  figureId: null,
  lineageId: null,
  battleId: null,
  ...NO_PLACE,
  holdUntil: null,
  holdSpan: 0,
  holdPaused: false,
  routeStep: 0,
  battleStep: 0,
  siteFocus: null,
  started: false,
  ready: false,
  failed: false,
  notesOpen: false,
  finderOpen: false,
  shareOpen: false,
  panelOpen: true,
  // 嵌入的小窗低矮，挂轴先收拢着
  sheetFolded: EMBED,
  setYear: (year) => set({ year: clampYear(year) }),
  setPlaying: (playing) => set({ playing, holdUntil: null }),
  togglePlay: () => set((s) => ({ playing: !s.playing, holdUntil: null })),
  setSpeed: (speed) => set({ speed }),
  setTour: (tour) => set({ tour }),
  setTourDepth: (tourDepth) => set({ tourDepth, tour: true }),
  setTourManual: (tourManual) => set({ tourManual }),
  setRouteId: (routeId) => set({ routeId, tour: true }),
  setChronoPin: (chronoPin) => set({ chronoPin }),
  setSound: (sound) => set({ sound }),
  setShowCities: (showCities) => set({ showCities }),
  setShowCorridors: (showCorridors) => set({ showCorridors }),
  setMode: (mode) => set((s) => ({ ...NO_PLACE, mode, playing: false, holdUntil: null, eventId: mode === 'overview' || mode === 'events' ? s.eventId : null })),
  // 停驻中合上详情卡，等于请导览继续往前走
  openEvent: (eventId) => set((s) => ({ ...NO_PLACE, eventId, figureId: null, holdUntil: eventId === null && s.holdUntil !== null ? 0 : s.holdUntil })),
  openFigure: (figureId) => set({ figureId, routeStep: 0, eventId: null, playing: false, holdUntil: null }),
  openLineage: (lineageId) => set({ ...NO_PLACE, lineageId, playing: false, holdUntil: null }),
  openBattle: (battleId) => set({ battleId, battleStep: 0, siteFocus: null, eventId: null, playing: false, holdUntil: null }),
  openCity: (cityId) => set({ cityId, corridorId: null, eventId: null, playing: false, holdUntil: null }),
  openCorridor: (corridorId) => set({ corridorId, cityId: null, eventId: null, playing: false, holdUntil: null }),
  setHold: (holdUntil) => set({ holdUntil, holdSpan: holdUntil === null ? 0 : Math.max(0, holdUntil - performance.now()) }),
  releaseHold: () => set((s) => (s.holdUntil === null ? s : { holdUntil: 0 })),
  shiftHold: (ms) => set((s) => (s.holdUntil === null ? s : { holdUntil: s.holdUntil + ms })),
  setHoldPaused: (holdPaused) => set({ holdPaused }),
  setRouteStep: (routeStep) => set({ routeStep }),
  setBattleStep: (battleStep) => set((s) => (Math.round(battleStep) === Math.round(s.battleStep) ? { battleStep } : { battleStep, siteFocus: null })),
  setSiteFocus: (siteFocus) => set({ siteFocus }),
  start: () => set({ started: true }),
  setReady: (ready) => set({ ready }),
  setFailed: (failed) => set({ failed }),
  setNotesOpen: (notesOpen) => set({ notesOpen }),
  setFinderOpen: (finderOpen) => set({ finderOpen }),
  setShareOpen: (shareOpen) => set({ shareOpen }),
  setPanelOpen: (panelOpen) => set({ panelOpen }),
  setSheetFolded: (sheetFolded) => set({ sheetFolded }),
}));

// 偏好设置变化时写入本地存储；嵌入的小窗不留偏好
useAtlas.subscribe((s, prev) => {
  if (EMBED) return;
  const keys: (keyof Prefs)[] = ['speed', 'tour', 'tourDepth', 'tourManual', 'chronoPin', 'sound', 'showCities', 'showCorridors'];
  if (keys.every((k) => s[k] === prev[k])) return;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(Object.fromEntries(keys.map((k) => [k, s[k]]))));
  } catch {
    // 本地存储不可用时只在本次会话内生效
  }
});
