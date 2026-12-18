import * as React from 'react';
import { useMediaQuery } from '../lib/motion';

/**
 * The pointer, as a writing quill: the nib sits on the pointer, the feather leans
 * with the direction of travel, and the tip leaves an ink line that fades behind
 * it. Any element with `data-cursor="…"` lends the quill a label.
 *
 * It follows the mouse on a desktop and the finger on a touch screen. It only
 * appears once a pointer has actually been placed, so it never sits stranded in
 * a corner, and on touch it fades out a moment after the finger lifts instead of
 * hanging over the page. It is `pointer-events: none` throughout, so taps and
 * scrolling pass straight through it. Off for reduced motion, where the real
 * cursor is left alone.
 */
export function Quill() {
  const fine = useMediaQuery('(pointer: fine)');
  const coarse = useMediaQuery('(pointer: coarse)');
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const quill = React.useRef<HTMLDivElement | null>(null);
  const inkRef = React.useRef<HTMLCanvasElement | null>(null);
  const [label, setLabel] = React.useState('');

  React.useEffect(() => {
    if ((!fine && !coarse) || still) return;

    const canvas = inkRef.current;
    const ctx = canvas?.getContext('2d') ?? null;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    const sizeCanvas = () => {
      if (!canvas || !ctx) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    };
    sizeCanvas();

    const point = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const last = { x: point.x, y: point.y };
    let lean = 0;
    let frames = 0;
    let raf = 0;
    let fading = false;

    const fade = () => {
      if (!ctx || !canvas) {
        fading = false;
        return;
      }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.075)';
      ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      ctx.globalCompositeOperation = 'source-over';
      frames -= 1;
      if (frames > 0) {
        raf = requestAnimationFrame(fade);
      } else {
        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
        fading = false;
      }
    };

    const draw = (x: number, y: number) => {
      if (!ctx) return;
      const dx = x - last.x;
      const dy = y - last.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.6) return;

      ctx.strokeStyle = 'rgba(228, 87, 46, 0.62)';
      ctx.lineWidth = Math.max(0.7, Math.min(2.4, 2.4 - distance * 0.03));
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      last.x = x;
      last.y = y;
      frames = 34;
      if (!fading) {
        fading = true;
        raf = requestAnimationFrame(fade);
      }
    };

    let idle = 0;
    const hide = () => quill.current?.classList.remove('is-live');

    const place = (x: number, y: number) => {
      point.x = x;
      point.y = y;
      lean += (Math.max(-16, Math.min(16, (x - last.x) * 0.55)) - lean) * 0.35;
      if (quill.current) {
        quill.current.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) rotate(${lean - 8}deg)`;
        quill.current.classList.add('is-live');
      }
      draw(x, y);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      place(event.clientX, event.clientY);
    };

    // Touch: the nib sits under the finger and stays where it lifts, then fades
    // out on its own so it is never left floating over the page.
    const touchMove = (event: TouchEvent) => {
      const t = event.touches[0] ?? event.changedTouches[0];
      if (!t) return;
      place(t.clientX, t.clientY);
      window.clearTimeout(idle);
      idle = window.setTimeout(hide, 1600);
    };

    const touchEnd = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(hide, 1600);
    };

    const down = () => {
      quill.current?.classList.add('is-down');
      if (ctx) {
        ctx.fillStyle = 'rgba(228, 87, 46, 0.7)';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        frames = 40;
        if (!fading) {
          fading = true;
          raf = requestAnimationFrame(fade);
        }
      }
    };
    const up = () => quill.current?.classList.remove('is-down');

    const over = (event: Event) => {
      const node = (event.target as HTMLElement | null)?.closest?.('[data-cursor]');
      const next = node?.getAttribute('data-cursor') ?? '';
      setLabel(next);
      quill.current?.classList.toggle('is-hot', next.length > 0);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('touchstart', touchMove, { passive: true });
    window.addEventListener('touchmove', touchMove, { passive: true });
    window.addEventListener('touchend', touchEnd, { passive: true });
    window.addEventListener('resize', sizeCanvas);
    document.addEventListener('pointerover', over, true);
    // Hiding the real cursor only makes sense where there is one.
    if (fine) document.documentElement.classList.add('has-quill');

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('touchstart', touchMove);
      window.removeEventListener('touchmove', touchMove);
      window.removeEventListener('touchend', touchEnd);
      window.removeEventListener('resize', sizeCanvas);
      document.removeEventListener('pointerover', over, true);
      document.documentElement.classList.remove('has-quill');
    };
  }, [fine, coarse, still]);

  if ((!fine && !coarse) || still) return null;

  return (
    <>
      <canvas className="ink" ref={inkRef} aria-hidden="true" />
      <div className="quill" ref={quill} aria-hidden="true">
        <svg viewBox="0 0 48 48" className="quill-mark">
          <path
            d="M6 43c1.4-6.6 4.2-11.4 8.4-15.2C21 22 30.6 15.6 41.4 9.4c1.4 9.4-2.6 17-9.2 21.6-4.4 3-9.6 4.4-14.4 4.2Z"
            fill="currentColor"
          />
          <path d="M6 43 30 22.4" stroke="#0f1629" strokeWidth="1.1" opacity="0.45" />
          <path d="M6 43c2.4-1.2 4.4-1.6 6.6-1.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M6 43.4 4.6 46" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="quill-label">{label}</span>
      </div>
    </>
  );
}
