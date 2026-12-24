// 画片与短片共用的笔墨：字体与墨色、印章、折行、字号取舍
import { seededRandom } from '@/modules/map_view/engine/paper';

export const BRUSH = "'Ma Shan Zheng', 'STKaiti', 'KaiTi', serif";
export const SERIF = "'Noto Serif SC', 'Songti SC', 'SimSun', serif";
export const LATIN = "'Cormorant Garamond', 'Noto Serif SC', Georgia, serif";
export const INK = '#1d1a16';
export const INK_SOFT = '#5b554b';
export const CINNABAR = '#b23a2b';

export type Ctx = CanvasRenderingContext2D;

// 印章：朱砂底、边缘微有残缺
export function seal(ctx: Ctx, x: number, y: number, size: number, glyph: string) {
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

// 折行：中文逐字、西文按词；行首不落句读，行尾不留前引号。超出行数时末行以省略号收住
export function wrap(ctx: Ctx, text: string, width: number, max: number): string[] {
  const lines: string[] = [];
  for (const para of text.split('\n')) {
    const tokens = para.match(/[“‘《（]*(?:[A-Za-z0-9À-ɏ’'.,;:!?()%–—\-/]+\s*|\s+|.)/gu) ?? [];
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
export function fitFont(ctx: Ctx, text: string, width: number, sizes: number[], font: (px: number) => string): number {
  for (const px of sizes) {
    ctx.font = font(px);
    if (ctx.measureText(text).width <= width) return px;
  }
  return sizes[sizes.length - 1];
}
