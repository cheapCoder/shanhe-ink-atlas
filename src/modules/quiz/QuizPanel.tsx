import { useState, type CSSProperties } from 'react';
import { getLang, t, tf, tx } from '@/locale';
import { EVENTS } from '@/data/events';
import { tToYear, yearToT } from '@/modules/time_line/timeScale';
import { pathOf } from '@/utils/permalink';
import { formatYear, formatYearShort } from '@/utils/year';
import { FULL_MARKS, ROUNDS, markOf, rankOf, stepYear, totalOf, yearsApart, type Answer } from './rounds';
import { leaveQuiz, lockGuess, nextRound, startQuiz, useQuiz } from './useQuiz';
import './quiz.css';

const FROM = -1000;
const TICKS = [FROM, 1, 500, 1000, 1200, 1400, 1500, 1600, 1700, 1800, 1900, 1950, 2000];
const T0 = yearToT(FROM);
const pos = (year: number) => `${((yearToT(year) - T0) / (1 - T0)) * 100}%`;
const at = (year: number) => ({ left: pos(year) }) as CSSProperties;
const STEPS = [-10, -1, 1, 10];

// 揭晓时列出最近的两则大事，帮读者把图和史事对上
const nearby = (year: number) =>
  EVENTS.filter((e) => e.importance > 1)
    .sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year) || b.importance - a.importance)
    .slice(0, 2)
    .sort((a, b) => a.year - b.year);

const setGuess = (year: number) => useQuiz.setState({ guess: Math.min(2025, Math.max(FROM, Math.round(year) || 1)) });

// 年表：猜的时候拖动朱笔，揭晓后标出答案与所猜之间的距离
function Scale({ guess, answer }: { guess: number; answer?: Answer }) {
  const [a, b] = answer ? [Math.min(answer.year, answer.guess), Math.max(answer.year, answer.guess)] : [0, 0];
  return (
    <div className="quiz-scale">
      <div className="quiz-scale__line" />
      {answer && <i className="quiz-scale__gap" style={{ left: pos(a), right: `calc(100% - ${pos(b)})` }} />}
      {TICKS.map((y) => (
        <span key={y} className="quiz-scale__tick latin" style={at(y)}>
          {formatYearShort(y)}
        </span>
      ))}
      <i className="quiz-scale__pen" style={at(guess)} />
      {answer && <i className="quiz-scale__answer" style={at(answer.year)} />}
      {!answer && (
        <input
          type="range"
          min={0}
          max={2000}
          step={1}
          value={((yearToT(guess) - T0) / (1 - T0)) * 2000}
          aria-label={t('quiz_ask')}
          aria-valuetext={formatYear(guess)}
          onChange={(e) => setGuess(tToYear(T0 + (Number(e.target.value) / 2000) * (1 - T0)))}
          onKeyDown={(e) => {
            const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }[e.key];
            if (e.key === 'Enter') lockGuess();
            else if (by) setGuess(stepYear(guess, by));
            else return;
            e.preventDefault();
          }}
        />
      )}
    </div>
  );
}

function Guess() {
  const guess = useQuiz((s) => s.guess);
  return (
    <>
      <p className="quiz__ask">{t('quiz_ask')}</p>
      <p className="quiz__tip">{t('quiz_tip')}</p>
      <Scale guess={guess} />
      <div className="quiz__row">
        {STEPS.slice(0, 2).map((d) => (
          <button key={d} className="quiz__step latin" aria-label={tf('quiz_earlier', { n: -d })} onClick={() => setGuess(stepYear(guess, d))}>
            −{-d}
          </button>
        ))}
        <b className="quiz__year latin">{formatYear(guess)}</b>
        {STEPS.slice(2).map((d) => (
          <button key={d} className="quiz__step latin" aria-label={tf('quiz_later', { n: d })} onClick={() => setGuess(stepYear(guess, d))}>
            +{d}
          </button>
        ))}
        <button className="ink-button quiz__lock" onClick={lockGuess}>
          {t('quiz_lock')}
        </button>
      </div>
    </>
  );
}

function Reveal({ last }: { last: Answer }) {
  const round = useQuiz((s) => s.round);
  const off = yearsApart(last.guess, last.year);
  return (
    <div aria-live="polite">
      <p className="quiz__ask">{tf('quiz_answer', { y: formatYear(last.year) })}</p>
      <p className="quiz__tip">{off ? tf(last.score === FULL_MARKS ? 'quiz_close' : 'quiz_off', { g: formatYear(last.guess), n: off }) : t('quiz_exact')}</p>
      <Scale guess={last.guess} answer={last} />
      <div className="quiz__row">
        <ul className="quiz__near">
          {nearby(last.year).map((e) => (
            <li key={e.id}>
              <b className="latin">{formatYear(e.year)}</b> {tx(e.title)}
            </li>
          ))}
        </ul>
        <b className="quiz__score latin">+{last.score}</b>
        <button className="ink-button quiz__lock" autoFocus onClick={nextRound}>
          {t(round + 1 < ROUNDS ? 'quiz_next' : 'quiz_finish')}
        </button>
      </div>
    </div>
  );
}

function Result({ answers, date }: { answers: Answer[]; date: string | null }) {
  const [copied, setCopied] = useState(false);
  const total = totalOf(answers);
  const rank = t(`quiz_rank_${rankOf(total)}`);
  const link = `${location.origin}${pathOf(getLang())}#quiz`;
  const text = [`${t('app_title')} · ${t('quiz_title')}${date ? ` ${date}` : ''}`, `${answers.map((a) => markOf(a.score)).join('')} ${total}/${ROUNDS * FULL_MARKS} ${rank}`, link].join('\n');
  const send = async () => {
    // 手机上唤起系统的分享面板，电脑上复制文字
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ text })) return void navigator.share({ text }).catch(() => undefined);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 剪贴板不可用时不作提示，成绩仍在眼前
    }
  };
  return (
    <>
      <div className="quiz__total">
        <span className="seal">{rank}</span>
        <p>
          <b className="latin">{total}</b> <span className="latin">/ {ROUNDS * FULL_MARKS}</span>
        </p>
      </div>
      <ol className="quiz__list">
        {answers.map((a) => (
          <li key={a.year}>
            <button title={t('quiz_visit')} onClick={() => leaveQuiz(a.year)}>
              <i style={{ width: `${Math.max(2, (a.score / FULL_MARKS) * 100)}%` }} />
              <b className="latin">{formatYear(a.year)}</b>
              <span>{tf('quiz_yours', { g: formatYear(a.guess) })}</span>
              <span className="latin">{a.score}</span>
            </button>
          </li>
        ))}
      </ol>
      {date && <p className="quiz__tip">{t('quiz_tomorrow')}</p>}
      <div className="quiz__row">
        <button className="ink-button" onClick={() => void send()}>
          {copied ? `✓ ${t('quiz_copied')}` : t('quiz_share')}
        </button>
        <button className="ink-button ink-button--ghost" onClick={() => startQuiz(false)}>
          {t('quiz_again')}
        </button>
        <button className="ink-button ink-button--ghost" onClick={() => leaveQuiz()}>
          {t('quiz_leave')}
        </button>
      </div>
    </>
  );
}

// 识年：盖住标题栏与时间轴，只留地图与一张答卷
export default function QuizPanel() {
  const { date, round, phase, answers } = useQuiz();
  return (
    <section className={`quiz quiz--${phase}`} aria-label={t('quiz_title')}>
      <div className="scroll-panel__rod" />
      <div className="scroll-panel__body">
        <div className="scroll-panel__paper">
          <header className="quiz__head">
            <i className="seal">{t('quiz_glyph')}</i>
            <h2>{t('quiz_title')}</h2>
            <span>{phase === 'done' ? (date ?? t('quiz_practice')) : `${date ? t('quiz_daily') : t('quiz_practice')} · ${tf('quiz_round', { i: round + 1, n: ROUNDS })}`}</span>
          </header>
          {phase === 'done' ? <Result answers={answers} date={date} /> : phase === 'reveal' ? <Reveal key={round} last={answers[round]} /> : <Guess key={round} />}
        </div>
        <button className="scroll-panel__close" aria-label={t('quiz_leave')} title={t('quiz_leave')} onClick={() => leaveQuiz()}>
          ×
        </button>
      </div>
      <div className="scroll-panel__rod" />
    </section>
  );
}
