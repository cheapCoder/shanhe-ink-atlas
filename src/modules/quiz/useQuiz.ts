// “识年”的进程：开局、落笔、揭晓、成绩。当天的成绩存在本地，一天只计一次
import { create } from 'zustand';
import { useAtlas } from '@/store/useAtlas';
import { getMapEngine } from '@/modules/map_view/mapBus';
import type { LonLat } from '@/types';
import { drawRounds, localDate, scoreOf, type Answer } from './rounds';

interface QuizState {
  on: boolean;
  // 当天日期；随手练习时为 null
  date: string | null;
  targets: number[];
  round: number;
  phase: 'guess' | 'reveal' | 'done';
  guess: number;
  answers: Answer[];
}

const KEY = 'shanhe.quiz';
const START_GUESS = 1000;
// 开题时的取景：旧大陆，各时代的疆域大多在此；读者可以自由拖动
const FRAME: LonLat[] = [[-12, 6], [140, 58]];

export const useQuiz = create<QuizState>(() => ({ on: false, date: null, targets: [], round: 0, phase: 'guess', guess: START_GUESS, answers: [] }));

function savedAnswers(date: string): Answer[] | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { date?: string; answers?: Answer[] } | null;
    return saved?.date === date && Array.isArray(saved.answers) ? saved.answers : null;
  } catch {
    return null;
  }
}

function save(date: string, answers: Answer[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ date, answers }));
  } catch {
    // 本地存储不可用时，当天可以重复作答
  }
}

function show(year: number) {
  useAtlas.getState().setYear(year);
  getMapEngine()?.flyToBounds(FRAME, 4, 1200);
}

let resume = 0;

export function startQuiz(daily = true) {
  const engine = getMapEngine();
  if (!engine) return;
  const s = useAtlas.getState();
  if (!useQuiz.getState().on) resume = s.year;
  s.setMode('overview');
  s.openEvent(null);
  s.setFinderOpen(false);
  const date = daily ? localDate() : null;
  const targets = drawRounds(date ?? String(Math.random()), engine.store.list.map((m) => m.year));
  const done = date ? savedAnswers(date) : null;
  useQuiz.setState({ on: true, date, targets, round: 0, phase: done ? 'done' : 'guess', guess: START_GUESS, answers: done ?? [] });
  show(targets[0]);
}

export function lockGuess() {
  const { targets, round, guess, answers } = useQuiz.getState();
  const year = targets[round];
  useQuiz.setState({ phase: 'reveal', answers: [...answers, { year, guess, score: scoreOf(year, guess) }] });
}

export function nextRound() {
  const { date, targets, round, answers } = useQuiz.getState();
  if (round + 1 < targets.length) {
    useQuiz.setState({ round: round + 1, phase: 'guess', guess: START_GUESS });
    return show(targets[round + 1]);
  }
  if (date) save(date, answers);
  useQuiz.setState({ phase: 'done' });
}

// 合卷：回到开局前的年份；从成绩单上点某一题时，则去看那一年
export function leaveQuiz(year?: number) {
  useQuiz.setState({ on: false });
  useAtlas.getState().setYear(year ?? resume);
  if (year === undefined) getMapEngine()?.resetView();
}
