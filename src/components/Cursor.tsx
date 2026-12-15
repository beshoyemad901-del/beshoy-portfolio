import * as React from 'react';
import { useMediaQuery } from '../lib/motion';

/**
 * A ring that trails the pointer and picks up a label from any element carrying
 * `data-cursor="…"`. Off entirely on touch devices and for reduced motion.
 */
export function Cursor() {
  const fine = useMediaQuery('(pointer: fine)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const ring = React.useRef<HTMLDivElement | null>(null);
  const dot = React.useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = React.useState('');

  React.useEffect(() => {
    if (!fine || reducedMotion) return;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const position = { x: target.x, y: target.y };
    let raf = 0;

    const move = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };

    const loop = () => {
      position.x += (target.x - position.x) * 0.16;
      position.y += (target.y - position.y) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const over = (event: Event) => {
      const node = (event.target as HTMLElement | null)?.closest?.('[data-cursor]');
      const next = node?.getAttribute('data-cursor') ?? '';
      setLabel(next);
      document.documentElement.classList.toggle('cursor-hot', next.length > 0);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, true);
    document.documentElement.classList.add('has-cursor');
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over, true);
      document.documentElement.classList.remove('has-cursor', 'cursor-hot');
    };
  }, [fine, reducedMotion]);

  if (!fine || reducedMotion) return null;

  return (
    <>
      <div className="cursor" ref={ring} aria-hidden="true">
        <span className="cursor-label">{label}</span>
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
