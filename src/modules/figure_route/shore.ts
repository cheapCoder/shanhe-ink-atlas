// 海陆掩膜：判断行迹上的一点是在陆上还是海上。0.2 度一格，看人物时才载入（十余 KB）
import type { LonLat } from '@/types';
import { dataFile } from '@/utils/dataFile';

let mask: { land: Uint8Array; w: number; h: number } | null = null;
let loading: Promise<void> | null = null;

export function loadShore(): Promise<void> {
  loading ??= (async () => {
    try {
      const bitmap = await createImageBitmap(await (await fetch(dataFile('base/landmask.png'))).blob());
      const c = document.createElement('canvas');
      c.width = bitmap.width;
      c.height = bitmap.height;
      const ctx = c.getContext('2d', { willReadFrequently: true })!;
      ctx.drawImage(bitmap, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      const land = new Uint8Array(c.width * c.height);
      for (let i = 0; i < land.length; i++) land[i] = data[i * 4] > 127 ? 1 : 0;
      mask = { land, w: c.width, h: c.height };
    } catch {
      // 取不到掩膜时，整段路按数据里标的水陆画
    }
  })();
  return loading;
}

export const shoreReady = () => mask !== null;

export function onLand([lon, lat]: LonLat): boolean {
  if (!mask) return false;
  const i = Math.floor((((lon + 540) % 360) / 360) * mask.w);
  const j = Math.min(mask.h - 1, Math.max(0, Math.floor(((90 - lat) / 180) * mask.h)));
  return mask.land[j * mask.w + i] === 1;
}
