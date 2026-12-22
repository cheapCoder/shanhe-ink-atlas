// 画师线程：按次序作画，画好以位图送回主线程（移交所有权，不复制）
import { setCenter, type Center } from './projection';
import { Painter, type PaintJob, type PlaceLabels } from './painter';

export type PaintRequest =
  | { type: 'init'; root: string; center: Center; worldWidth: number; textureWidth: number }
  | { type: 'paint'; id: number; job: PaintJob };

export type PaintResponse =
  | { type: 'ready'; labels: PlaceLabels }
  | { type: 'painted'; id: number; image: ImageBitmap }
  | { type: 'failed'; id: number | null; error: string };

const post = (msg: PaintResponse, transfer: Transferable[] = []) => (self as unknown as Worker).postMessage(msg, transfer);
const painter = new Painter();

self.onmessage = async ({ data }: MessageEvent<PaintRequest>) => {
  try {
    if (data.type === 'init') {
      setCenter(data.center);
      post({ type: 'ready', labels: await painter.init(data.root, data.worldWidth, data.textureWidth) });
      return;
    }
    const canvas = (await painter.paint(data.job)) as OffscreenCanvas;
    const image = canvas.transferToImageBitmap();
    post({ type: 'painted', id: data.id, image }, [image]);
  } catch (e) {
    post({ type: 'failed', id: data.type === 'paint' ? data.id : null, error: String(e) });
  }
};
