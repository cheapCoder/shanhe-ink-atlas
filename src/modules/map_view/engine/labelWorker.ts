// 书写线程：按主线程排好的版写标注，写完以位图送回（移交所有权，不复制）。
// 毛笔字笔画繁复，逐字光栅化是镜头飞行中最重的一件活，放在这里便不占主线程
import { resetLabels, writeScript, type LabelScript } from './labels';

export interface FontFaceSource {
  family: string;
  src: string;
  weight: string;
  style: string;
  unicodeRange: string;
}

export type ScribeRequest =
  | { type: 'init'; faces: FontFaceSource[] }
  | { type: 'write'; id: number; width: number; height: number; dpr: number; script: LabelScript }
  // 主线程换了语言或字体，写好的字一并作废
  | { type: 'reset' };

export type ScribeResponse =
  | { type: 'ready'; able: boolean }
  | { type: 'written'; id: number; image: ImageBitmap }
  // 字体这时才到，此前是用后备字体写的
  | { type: 'late' };

const post = (msg: ScribeResponse, transfer: Transferable[] = []) => (self as unknown as Worker).postMessage(msg, transfer);
const fonts = (self as unknown as { fonts?: FontFaceSet }).fonts;

// 字体迟迟不到时先用后备字体写，与主线程等字体的时限一致
const FONT_WAIT_MS = 1200;

// Chromium 的后台线程里，某一字号用过之后才到的字体分片，对这个字号不再生效，缺的字会一直是后备字体。
// 因此在字体清单末尾添一个随已到分片数变化的虚名，换一批分片就算换一种字体，从头查起
const batch = () => `, "batch-${[...fonts!].filter((f) => f.status === 'loaded').length}"`;

function loadFonts(script: LabelScript): Promise<void> {
  // 同一字体的字并在一起取；字号不影响取哪些字体文件，一律按 20 像素
  const wanted = new Map<string, Set<string>>();
  const want = (font: string, text: string) => {
    const face = font.replace(/[\d.]+px/, '20px');
    let chars = wanted.get(face);
    if (!chars) wanted.set(face, (chars = new Set()));
    for (const c of text) chars.add(c);
  };
  for (const s of script.places) want(s.font, s.text);
  for (const s of script.polities) want(s.font, s.lines.join(''));
  let late = false;
  const loading = Promise.all([...wanted].map(([face, chars]) => fonts!.load(face, [...chars].join('')))).then(
    () => late && post({ type: 'late' }),
    () => undefined,
  );
  const waited = new Promise<void>((resolve) =>
    setTimeout(() => {
      late = true;
      resolve();
    }, FONT_WAIT_MS),
  );
  return Promise.race([loading.then(() => undefined), waited]);
}

self.onmessage = async ({ data }: MessageEvent<ScribeRequest>) => {
  if (data.type === 'init') {
    if (fonts) for (const f of data.faces) fonts.add(new FontFace(f.family, f.src, { weight: f.weight, style: f.style, unicodeRange: f.unicodeRange }));
    post({ type: 'ready', able: fonts !== undefined && data.faces.length > 0 });
  } else if (data.type === 'reset') resetLabels();
  else {
    await loadFonts(data.script);
    const canvas = new OffscreenCanvas(data.width, data.height);
    for (const step of writeScript(canvas.getContext('2d')!, data.script, data.dpr, batch())) void step;
    const image = canvas.transferToImageBitmap();
    post({ type: 'written', id: data.id, image }, [image]);
  }
};
