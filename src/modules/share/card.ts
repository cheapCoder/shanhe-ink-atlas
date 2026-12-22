// 画片：把当前画面另画成一张可保存、可转发的竖幅。上为地图，下为题记，角上是直达这一幕的二维码
import { encode } from 'uqr';
import { getLang, t } from '@/locale';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { paintPaper } from '@/modules/map_view/engine/paper';
import type { View } from '@/modules/map_view/engine/projection';
import { currentScene, type Scene } from './caption';
import { BRUSH, CINNABAR, INK, INK_SOFT, LATIN, SERIF, fitFont, seal, wrap, type Ctx } from './ink';
import { shareUrl } from './urlState';

const W = 1080;
const H = 1440;
const DPR = 2;
const MARGIN = 44;
const MAP = { x: MARGIN, y: MARGIN, w: W - MARGIN * 2, h: 890 };

function drawMark(ctx: Ctx, view: View, scene: Scene) {
  if (!scene.mark) return;
  const x = scene.mark.at[0] * view.k + view.x;
  const y = scene.mark.at[1] * view.k + view.y;
  for (const [r, a] of [[46, 0.16], [30, 0.3]]) {
    ctx.strokeStyle = `rgba(178, 58, 43, ${a})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  seal(ctx, x - 17, y - 17, 34, scene.glyph);
}

function drawQr(ctx: Ctx, url: string, x: number, y: number, size: number) {
  const { data, size: n } = encode(url, { ecc: 'M', border: 0 });
  const cell = size / n;
  ctx.fillStyle = INK;
  data.forEach((row, j) => row.forEach((on, i) => on && ctx.fillRect(x + i * cell, y + j * cell, cell + 0.3, cell + 0.3)));
}

const loadFonts = (scene: Scene) => {
  const zh = scene.title + scene.line + scene.body + scene.glyph + t('app_title') + t('app_seal') + t('share_scan');
  const faces = [`40px ${BRUSH}`, `24px ${SERIF}`, `600 40px ${LATIN}`, `24px ${LATIN}`, `600 24px ${SERIF}`];
  return Promise.race([Promise.all(faces.map((f) => document.fonts.load(f, zh).catch(() => []))), new Promise((r) => window.setTimeout(r, 4000))]);
};

export async function paintCard(): Promise<Blob | null> {
  const engine = getMapEngine();
  if (!engine) return null;
  const scene = currentScene();
  const [still] = await Promise.all([engine.still({ width: MAP.w, height: MAP.h, dpr: DPR }, { box: scene.box, at: scene.mark?.at }, scene.painters), loadFonts(scene)]);
  if (!still) return null;
  const zh = getLang() === 'zh';

  const canvas = document.createElement('canvas');
  paintPaper(canvas, W, H, DPR);
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  // 画片常在手机上小图浏览，纸色提亮一些
  ctx.fillStyle = 'rgba(255, 252, 243, 0.42)';
  ctx.fillRect(0, 0, W, H);

  // 地图与边框

  ctx.save();
  ctx.beginPath();
  ctx.rect(MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.clip();
  ctx.fillStyle = 'rgba(214, 203, 178, 0.35)';
  ctx.fillRect(MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.drawImage(still.canvas, MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.translate(MAP.x, MAP.y);
  drawMark(ctx, still.view, scene);
  ctx.restore();
  ctx.strokeStyle = 'rgba(29, 26, 22, 0.75)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(MAP.x, MAP.y, MAP.w, MAP.h);
  ctx.lineWidth = 1;
  ctx.strokeRect(MAP.x - 7, MAP.y - 7, MAP.w + 14, MAP.h + 14);

  // 题记

  const top = MAP.y + MAP.h + 34;
  const qr = 176;
  const textW = MAP.w - qr - 56;
  ctx.textBaseline = 'alphabetic';
  seal(ctx, MARGIN, top + 4, 62, scene.glyph);
  ctx.fillStyle = INK;
  const titleFont = (px: number) => (zh ? `${px}px ${BRUSH}` : `600 ${px}px ${LATIN}`);
  const px = fitFont(ctx, scene.title, textW - 84, [60, 54, 48, 42, 36, 30], titleFont);
  ctx.font = titleFont(px);
  ctx.fillText(scene.title, MARGIN + 84, top + 36 + px * 0.34);
  ctx.font = zh ? `22px ${SERIF}` : `italic 26px ${LATIN}`;
  ctx.fillStyle = CINNABAR;
  ctx.fillText(wrap(ctx, scene.line, textW, 1)[0] ?? '', MARGIN, top + 112);
  ctx.font = zh ? `24px ${SERIF}` : `25px ${LATIN}`;
  ctx.fillStyle = '#37322a';
  const lead = zh ? 41 : 35;
  wrap(ctx, scene.body, textW, 6).forEach((line, i) => ctx.fillText(line, MARGIN, top + 160 + i * lead));

  // 二维码

  const qx = W - MARGIN - qr;
  ctx.fillStyle = 'rgba(252, 248, 238, 0.85)';
  ctx.fillRect(qx - 12, top, qr + 24, qr + 24);
  ctx.strokeStyle = 'rgba(29, 26, 22, 0.28)';
  ctx.strokeRect(qx - 12, top, qr + 24, qr + 24);
  drawQr(ctx, shareUrl(), qx, top + 12, qr);
  ctx.textAlign = 'center';
  ctx.fillStyle = INK_SOFT;
  ctx.font = zh ? `18px ${SERIF}` : `21px ${LATIN}`;
  ctx.fillText(t('share_scan'), qx + qr / 2, top + qr + 52);

  // 落款

  ctx.textAlign = 'right';
  ctx.fillStyle = INK;
  ctx.font = `42px ${BRUSH}`;
  ctx.fillText(t('app_title'), W - MARGIN - 56, H - 84);
  seal(ctx, W - MARGIN - 44, H - 121, 44, t('app_seal'));
  ctx.fillStyle = INK_SOFT;
  ctx.font = `21px ${LATIN}`;
  ctx.fillText(location.host, W - MARGIN, H - 50);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.92));
}
