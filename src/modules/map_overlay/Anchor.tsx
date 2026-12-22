import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { useEngine } from '@/modules/map_view/useMapState';

interface Props {
  // 基准平面坐标
  at: [number, number];
  className: string;
  children: ReactNode;
  opacity?: number;
  zIndex?: number;
}

// 钉在地图上某一点的浮层元素。镜头移动时直接改写自身的变换，不经过 React 重新渲染；移出屏幕时隐去
export default function Anchor({ at: [bx, by], className, children, opacity, zIndex }: Props) {
  const engine = useEngine();
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!engine) return;
    // 换了落点会重新订阅，此时元素可能正隐着
    let shown = ref.current?.style.display !== 'none';
    return engine.subscribeView((v) => {
      const el = ref.current;
      if (!el) return;
      const x = bx * v.k + v.x;
      const y = by * v.k + v.y;
      const visible = x > -80 && y > -80 && x < v.width + 80 && y < v.height + 80;
      if (visible !== shown) {
        shown = visible;
        el.style.display = visible ? '' : 'none';
      }
      if (visible) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }, [engine, bx, by]);
  return (
    <div ref={ref} className={className} style={{ opacity, zIndex }}>
      {children}
    </div>
  );
}
