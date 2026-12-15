import * as React from 'react';
import { reduced } from '../lib/motion';

/**
 * The page's own doodles, behind the copy: a pen that draws a long line as the
 * page is scrolled, and thought bubbles that swell and pop as you pass them.
 *
 * One fixed layer, so the pen never has to chase a tall document: the line is
 * drawn across the viewport and its length is tied to how far the page has been
 * read. Nothing here is announced to a screen reader, and on a reduced-motion
 * device it is not rendered at all.
 */

const BUBBLES = [
  { id: 'a', x: '4.5%', y: '24%', size: 76, at: 0.1, flip: false },
  { id: 'b', x: '87%', y: '42%', size: 58, at: 0.3, flip: true },
  { id: 'c', x: '7%', y: '62%', size: 68, at: 0.5, flip: false },
  { id: 'd', x: '86%', y: '74%', size: 54, at: 0.7, flip: true },
];

/** One loose line, wandering down the viewport, in a 1000 x 1000 box. */
const LINE =
  'M -30 96 C 150 30 300 236 470 196 S 700 34 862 142 C 986 224 892 372 736 372 S 372 328 238 466 C 108 596 258 716 458 694 S 776 654 898 792 C 976 880 940 958 872 1006';

export function Backdrop() {
  const lineRef = React.useRef<SVGPathElement | null>(null);
  const penRef = React.useRef<HTMLSpanElement | null>(null);
  const bubbleRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [on, setOn] = React.useState(false);

  React.useEffect(() => {
    if (reduced()) return;
    setOn(true);
  }, []);

  React.useEffect(() => {
    if (!on) return;
    const line = lineRef.current;
    if (!line) return;

    let total = line.getTotalLength();
    let raf = 0;
    let progress = 0;

    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));

      const drawn = Math.max(0.5, total * progress);
      line.style.strokeDasharray = String(total);
      line.style.strokeDashoffset = String(total - drawn);

      const pen = penRef.current;
      const ctm = line.getScreenCTM();
      if (pen && ctm) {
        const tip = line.getPointAtLength(drawn);
        const ahead = line.getPointAtLength(Math.min(total, drawn + 3));
        const from = new DOMPoint(tip.x, tip.y).matrixTransform(ctm);
        const to = new DOMPoint(ahead.x, ahead.y).matrixTransform(ctm);
        const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
        pen.style.transform = `translate3d(${from.x}px, ${from.y}px, 0) rotate(${angle}deg)`;
        pen.style.opacity = progress > 0.015 && progress < 0.985 ? '1' : '0';
      }

      BUBBLES.forEach((bubble, index) => {
        const node = bubbleRefs.current[index];
        if (!node) return;
        const live = progress >= bubble.at;
        if (live && !node.dataset.popped) {
          node.dataset.popped = '1';
          node.classList.remove('is-popping');
          void node.offsetWidth;
          node.classList.add('is-popping');
        } else if (!live && progress < bubble.at - 0.06 && node.dataset.popped) {
          delete node.dataset.popped;
          node.classList.remove('is-popping');
        }
      });
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };

    const remeasure = () => {
      total = line.getTotalLength();
      schedule();
    };

    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', remeasure);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="backdrop-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path
          ref={lineRef}
          className="backdrop-line"
          d={LINE}
          fill="none"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>

      <span className="backdrop-pen" ref={penRef}>
        <svg viewBox="0 0 30 30" width="26" height="26">
          <path d="M4 26 8.6 25.1 26 7.7a2.6 2.6 0 0 0 0-3.7l-.1-.1a2.6 2.6 0 0 0-3.7 0L4.9 21.4Z" fill="currentColor" opacity="0.9" />
          <path d="M4 26l1.4-6.4 5 5Z" fill="#0f1629" opacity="0.55" />
        </svg>
      </span>

      {BUBBLES.map((bubble, index) => (
        <span
          key={bubble.id}
          ref={(node) => {
            bubbleRefs.current[index] = node;
          }}
          className={`bubble${bubble.flip ? ' bubble--flip' : ''}`}
          style={{
            left: bubble.x,
            top: bubble.y,
            width: bubble.size,
            height: bubble.size,
          }}
        >
          <svg viewBox="0 0 64 64" className="bubble-shape">
            <path
              d="M32 6c13.3 0 24 8.5 24 19S45.3 44 32 44c-2.3 0-4.6-.2-6.7-.7-4 4-9.6 6.4-15.9 6.6 2.6-2.7 4.2-5.9 4.8-9.3C10 37.4 8 31.9 8 25 8 14.5 18.7 6 32 6Z"
              fill="currentColor"
              opacity="0.1"
            />
            <path
              d="M32 6c13.3 0 24 8.5 24 19S45.3 44 32 44c-2.3 0-4.6-.2-6.7-.7-4 4-9.6 6.4-15.9 6.6 2.6-2.7 4.2-5.9 4.8-9.3C10 37.4 8 31.9 8 25 8 14.5 18.7 6 32 6Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M32 15a8 8 0 0 0-4.6 14.5c.9.7 1.4 1.4 1.6 2.5h6c.2-1.1.7-1.8 1.6-2.5A8 8 0 0 0 32 15Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M29.4 35.5h5.2M30.6 38.6h2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="bubble-trail">
            <i />
            <i />
          </span>
          <span className="bubble-burst" />
        </span>
      ))}
    </div>
  );
}
