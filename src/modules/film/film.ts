// 短片：把一国历代疆域逐期画在一张画布上，由浏览器自带的录制器录成视频。
// 取景固定为历代疆域的总范围，消长一望可知；放映一期时备下一期，机器慢时那一期就多停一会儿
import type { Lineage } from '@/types';
import { getLang, t, tx } from '@/locale';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { paintPaper } from '@/modules/map_view/engine/paper';
import { BRUSH, CINNABAR, INK, INK_SOFT, LATIN, SERIF, fitFont, seal, type Ctx } from '@/modules/share/ink';
import { tapAmbience } from '@/modules/sound/useAmbience';
import type { AreaPoint } from '@/modules/territory/lineage';
import { tToYear, yearToT } from '@/modules/time_line/timeScale';
import { formatArea, formatYear } from '@/utils/year';

export const FILM_W = 1080;
export const FILM_H = 1350;
const MARGIN = 40;
const MAP = { x: MARGIN, y: MARGIN, w: FILM_W - MARGIN * 2, h: 880 };
// 短片多在手机上看，地图按较小的画幅排字再放大，字迹更清楚
const MAP_SCALE = 1.4;
const CHART = { x: MARGIN + 4, y: 1112, w: FILM_W - MARGIN * 2 - 8, h: 118 };

const FPS = 30;
const FADE_MS = 420;
const LAST_MS = 2600;
// 全片大约放多久；国祚短的每期多停，长的少停
const TARGET_MS = 26000;
const HOLD_MS = [720, 1700] as const;

// 依次试用：MP4 便于在手机与社交平台转发，不支持时用 WebM
const TYPES = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];

export interface Progress {
  stage: 'gather' | 'roll';
  // 0—1
  done: number;
}

function recorderFor(stream: MediaStream): MediaRecorder {
  for (const mimeType of TYPES) {
    if (!MediaRecorder.isTypeSupported(mimeType)) continue;
    try {
      return new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
    } catch {
      // 报称支持却建不起来的，换下一种
    }
  }
  return new MediaRecorder(stream);
}

// 不随时间变化的部分：纸、图框、题名、落款与面积曲线的淡影
function paintGround(lineage: Lineage, points: AreaPoint[], zh: boolean): HTMLCanvasElement {
  const ground = document.createElement('canvas');
  paintPaper(ground, FILM_W, FILM_H, 1);
  const ctx = ground.getContext('2d')!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(255, 252, 243, 0.42)';
  ctx.fillRect(0, 0, FILM_W, FILM_H);
  ctx.strokeStyle = 'rgba(29, 26, 22, 0.75)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.lineWidth = 1;
  ctx.strokeRect(MAP.x - 7, MAP.y - 7, MAP.w + 14, MAP.h + 14);

  seal(ctx, MARGIN, 958, 60, t('find_glyph_nation'));
  const titleFont = (px: number) => (zh ? `${px}px ${BRUSH}` : `600 ${px}px ${LATIN}`);
  ctx.fillStyle = INK;
  const px = fitFont(ctx, tx(lineage.name), 430, [60, 52, 46, 40, 34], titleFont);
  ctx.font = titleFont(px);
  ctx.fillText(tx(lineage.name), MARGIN + 80, 990 + px * 0.34);

  ctx.fillStyle = 'rgba(29, 26, 22, 0.1)';
  ctx.fill(curve(points, points.length - 1));
  ctx.strokeStyle = 'rgba(29, 26, 22, 0.35)';
  ctx.beginPath();
  ctx.moveTo(CHART.x, CHART.y + CHART.h);
  ctx.lineTo(CHART.x + CHART.w, CHART.y + CHART.h);
  ctx.stroke();

  ctx.fillStyle = INK_SOFT;
  ctx.font = zh ? `22px ${SERIF}` : `24px ${LATIN}`;
  ctx.fillText(t('film_note'), MARGIN, FILM_H - 38);
  ctx.textAlign = 'right';
  ctx.font = `24px ${LATIN}`;
  ctx.fillText(location.host, FILM_W - MARGIN - 210, FILM_H - 38);
  ctx.fillStyle = INK;
  ctx.font = `38px ${BRUSH}`;
  ctx.fillText(t('app_title'), FILM_W - MARGIN - 48, FILM_H - 36);
  seal(ctx, FILM_W - MARGIN - 38, FILM_H - 68, 38, t('app_seal'));
  return ground;
}

const chartX = (points: AreaPoint[], year: number) => {
  const [a, b] = [yearToT(points[0].year), yearToT(points[points.length - 1].year)];
  return CHART.x + ((yearToT(year) - a) / Math.max(1e-6, b - a)) * CHART.w;
};

const chartY = (points: AreaPoint[], area: number) => CHART.y + CHART.h * (1 - area / Math.max(...points.map((p) => p.core)));

// 面积曲线：画到第 step 期（可为小数）为止
function curve(points: AreaPoint[], step: number): Path2D {
  const path = new Path2D();
  const base = CHART.y + CHART.h;
  path.moveTo(chartX(points, points[0].year), base);
  const last = Math.floor(step);
  for (let i = 0; i <= last; i++) path.lineTo(chartX(points, points[i].year), chartY(points, points[i].core));
  const [x, y] = headOf(points, step);
  path.lineTo(x, y);
  path.lineTo(x, base);
  path.closePath();
  return path;
}

function headOf(points: AreaPoint[], step: number): [number, number] {
  const i = Math.floor(step);
  const f = step - i;
  const [a, b] = [points[i], points[Math.min(points.length - 1, i + 1)]];
  const mix = (p: number, q: number) => p + (q - p) * f;
  return [mix(chartX(points, a.year), chartX(points, b.year)), mix(chartY(points, a.core), chartY(points, b.core))];
}

interface Stage {
  ground: HTMLCanvasElement;
  points: AreaPoint[];
  zh: boolean;
  from: HTMLCanvasElement | null;
  to: HTMLCanvasElement;
}

// 画第 i 期的一帧；fade 为由上一期过渡到这一期的进度
function paintFrame(ctx: Ctx, s: Stage, i: number, fade: number) {
  const { points, zh } = s;
  const step = s.from ? i - 1 + fade : i;
  ctx.drawImage(s.ground, 0, 0);
  if (s.from && fade < 1) ctx.drawImage(s.from, MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.globalAlpha = s.from ? fade : 1;
  ctx.drawImage(s.to, MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.globalAlpha = 1;

  // 年份随过渡走动，落定后即这一期的年份
  const year = fade < 1 && s.from ? tToYear(yearToT(points[i - 1].year) + (yearToT(points[i].year) - yearToT(points[i - 1].year)) * fade) : points[i].year;
  ctx.textAlign = 'right';
  ctx.fillStyle = INK;
  ctx.font = `600 76px ${LATIN}`;
  ctx.fillText(formatYear(Math.round(year) || 1), FILM_W - MARGIN, 1012);

  const now = points[fade < 0.5 && s.from ? i - 1 : i];
  ctx.textAlign = 'left';
  ctx.fillStyle = CINNABAR;
  ctx.font = zh ? `600 33px ${SERIF}` : `600 36px ${LATIN}`;
  ctx.fillText(tx(now.label), MARGIN, 1072);
  ctx.textAlign = 'right';
  ctx.fillStyle = INK_SOFT;
  ctx.font = zh ? `28px ${SERIF}` : `31px ${LATIN}`;
  ctx.fillText(`${formatArea(now.core)} ${t('country_unit')}`, FILM_W - MARGIN, 1072);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(178, 58, 43, 0.42)';
  ctx.fill(curve(points, step));
  const [hx, hy] = headOf(points, step);
  ctx.fillStyle = CINNABAR;
  ctx.beginPath();
  ctx.arc(hx, hy, 7, 0, Math.PI * 2);
  ctx.fill();
}

const ease = (x: number) => x * x * (3 - 2 * x);

export async function recordFilm(canvas: HTMLCanvasElement, lineage: Lineage, points: AreaPoint[], onProgress: (p: Progress) => void, signal: AbortSignal): Promise<Blob | null> {
  const engine = getMapEngine();
  if (!engine || points.length < 2) return null;
  const years = points.map((p) => p.year);
  const zh = getLang() === 'zh';
  const words = [tx(lineage.name), ...points.map((p) => tx(p.label)), t('film_note'), t('app_title'), t('app_seal'), t('find_glyph_nation'), t('country_unit'), formatYear(-1), formatYear(100)].join('');
  await Promise.all([`40px ${BRUSH}`, `24px ${SERIF}`, `600 24px ${SERIF}`, `600 40px ${LATIN}`, `24px ${LATIN}`].map((f) => document.fonts.load(f, words).catch(() => [])));

  let read = 0;
  const box = await engine.highlightSpan(years, () => onProgress({ stage: 'gather', done: ++read / years.length }));
  if (!box || signal.aborted) return null;
  const shot = async (i: number) => (await engine.still({ width: Math.round(MAP.w / MAP_SCALE), height: Math.round(MAP.h / MAP_SCALE), dpr: MAP_SCALE }, { box }, [], years[i]))?.canvas ?? null;

  const first = await shot(0);
  if (!first || signal.aborted) return null;
  canvas.width = FILM_W;
  canvas.height = FILM_H;
  const ctx = canvas.getContext('2d')!;
  const stage: Stage = { ground: paintGround(lineage, points, zh), points, zh, from: null, to: first };
  paintFrame(ctx, stage, 0, 1);

  const stream = canvas.captureStream(FPS);
  const music = tapAmbience();
  music?.stream.getAudioTracks().forEach((track) => stream.addTrack(track));
  const recorder = recorderFor(stream);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const finished = new Promise<void>((resolve) => (recorder.onstop = () => resolve()));
  // 切到别的标签页时画面不再更新，录制随之暂停
  const onVisibility = () => {
    if (document.hidden && recorder.state === 'recording') recorder.pause();
    else if (!document.hidden && recorder.state === 'paused') recorder.resume();
  };
  document.addEventListener('visibilitychange', onVisibility);

  try {
    recorder.start(1000);
    const hold = Math.min(HOLD_MS[1], Math.max(HOLD_MS[0], TARGET_MS / points.length));
    for (let i = 0; i < points.length && !signal.aborted; i++) {
      const last = i === points.length - 1;
      let upcoming: HTMLCanvasElement | null | undefined = last ? null : undefined;
      // 取不到下一幅时以空画面收场，不让放映一直等下去
      if (!last)
        void shot(i + 1).then(
          (c) => (upcoming = c),
          () => (upcoming = null),
        );
      await play((elapsed) => {
        paintFrame(ctx, stage, i, stage.from ? ease(Math.min(1, elapsed / FADE_MS)) : 1);
        return elapsed < (last ? LAST_MS : hold) || upcoming === undefined;
      }, signal);
      onProgress({ stage: 'roll', done: (i + 1) / points.length });
      if (last) break;
      if (!upcoming) return null;
      stage.from = stage.to;
      stage.to = upcoming;
    }
  } finally {
    document.removeEventListener('visibilitychange', onVisibility);
    if (recorder.state !== 'inactive') recorder.stop();
    await finished;
    music?.release();
    stream.getTracks().forEach((track) => track.stop());
  }
  return signal.aborted ? null : new Blob(chunks, { type: recorder.mimeType.split(';')[0] });
}

// 逐帧放映，直到 frame 返回 false；帧率以 FPS 为限
function play(frame: (elapsed: number) => boolean, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    let elapsed = 0;
    let before = 0;
    const tick = (now: number) => {
      if (signal.aborted) return resolve();
      const dt = before ? now - before : 0;
      if (before && dt < 1000 / FPS - 4) return void requestAnimationFrame(tick);
      before = now;
      // 从别的标签页回来时不跳过中间的画面
      elapsed += Math.min(dt, 100);
      if (frame(elapsed)) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}
