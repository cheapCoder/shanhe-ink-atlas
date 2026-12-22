// 画片：把当前画面另画成一张可保存、可转发的竖幅。上为地图，下为题记，角上是直达这一幕的二维码
import { encode } from 'uqr';
import { getLang, t } from '@/locale';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { paintPaper, seededRandom } from '@/modules/map_view/engine/paper';
import type { View } from '@/modules/map_view/engine/projection';
import { currentScene, type Scene } from './caption';
import { shareUrl } from './urlState';

const W = 1080;
const H = 1440;
const DPR = 2;
const MARGIN = 44;
const MAP = { x: MARGIN, y: MARGIN, w: W - MARGIN * 2, h: 890 };

const BRUSH = "'Ma Shan Zheng', 'STKaiti', 'KaiTi', serif";
const SERIF = "'Noto Serif SC', 'Songti SC', 'SimSun', serif";
const LATIN = "'Cormorant Garamond', 'Noto Serif SC', Georgia, serif";
const INK = '#1d1a16';
const INK_SOFT = '#5b554b';
const CINNABAR = '#b23a2b';

type Ctx = CanvasRenderingContext2D;

// 印章：朱砂底、边缘微有残缺
function seal(ctx: Ctx, x: number, y: number, size: number, glyph: string) {
  const rand = seededRandom(glyph.charCodeAt(0) + size);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = CINNABAR;
  ctx.beginPath();
  const n = 9;
  const nick = () => rand() * size * 0.022;
  for (let i = 0; i < n; i++) ctx.lineTo((i / n) * size, nick());
  for (let i = 0; i < n; i++) ctx.lineTo(size - nick(), (i / n) * size);
  for (let i = n; i > 0; i--) ctx.lineTo((i / n) * size, size - nick());
  for (let i = n; i > 0; i--) ctx.lineTo(nick(), (i / n) * size);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(248, 239, 226, 0.6)';
  ctx.lineWidth = size * 0.035;
  ctx.strokeRect(size * 0.08, size * 0.08, size * 0.84, size * 0.84);
  ctx.fillStyle = '#f8efe2';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (glyph.length === 1) {
    ctx.font = `${size * 0.66}px ${BRUSH}`;
    ctx.fillText(glyph, size / 2, size * 0.53);
  } else {
    ctx.font = `${size * 0.4}px ${BRUSH}`;
    [...glyph].slice(0, 2).forEach((c, i) => ctx.fillText(c, size / 2, size * (0.3 + i * 0.42)));
  }
  ctx.restore();
}

// 折行：中文逐字、西文按词；行首不落标点。超出行数时末行以省略号收住
function wrap(ctx: Ctx, text: string, width: number, max: number): string[] {
  const lines: string[] = [];
  for (const para of text.split('\n')) {
    const tokens = para.match(/[A-Za-z0-9À-ɏ’'.,;:!?()%–—\-/]+\s*|\s+|./gu) ?? [];
    let line = '';
    for (const tok of tokens) {
      if (line && ctx.measureText(line + tok.trimEnd()).width > width && !/^[，。、；：！？）》”’…—]/.test(tok)) {
        lines.push(line.trimEnd());
        line = tok.trimStart();
      } else line += tok;
    }
    if (line) lines.push(line.trimEnd());
  }
  if (lines.length <= max) return lines;
  let last = lines[max - 1];
  // 西文退到完整的词
  while (last && ctx.measureText(`${last}…`).width > width) last = /[A-Za-z]$/.test(last) && last.includes(' ') ? last.slice(0, last.lastIndexOf(' ')) : last.slice(0, -1);
  return [...lines.slice(0, max - 1), `${last.replace(/[，。、；：,.;:\s]+$/, '')}…`];
}

// 字号由大到小试，直到一行写得下
function fitFont(ctx: Ctx, text: string, width: number, sizes: number[], font: (px: number) => string): number {
  for (const px of sizes) {
    ctx.font = font(px);
    if (ctx.measureText(text).width <= width) return px;
  }
  return sizes[sizes.length - 1];
}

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
