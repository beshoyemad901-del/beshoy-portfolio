import * as React from 'react';
import { reduced } from '../lib/motion';

/**
 * CRT static: a tiny canvas of white noise stretched to whatever box it sits in.
 * One frame is painted at rest so a reduced-motion device still gets the texture.
 */
export function Noise({ className = '', fps = 20 }: { className?: string; fps?: number }) {
  const ref = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 180;
    const height = 120;
    canvas.width = width;
    canvas.height = height;
    const frame = ctx.createImageData(width, height);

    const paint = () => {
      const data = frame.data;
      for (let i = 0; i < data.length; i += 4) {
        const value = 26 + Math.random() * 229;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
        data[i + 3] = 255;
      }
      ctx.putImageData(frame, 0, 0);
    };

    paint();
    if (reduced()) return;

    let raf = 0;
    let last = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 1000 / fps) return;
      last = time;
      paint();
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [fps]);

  return <canvas ref={ref} className={`noise ${className}`.trim()} aria-hidden="true" />;
}
