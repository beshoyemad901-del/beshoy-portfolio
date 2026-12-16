/**
 * Motion primitives.
 *
 * Everything here is hand-rolled on top of the browser: IntersectionObserver for
 * reveals, requestAnimationFrame for scroll-linked values, pointer events for the
 * magnetic and tilt effects. No animation library, so there is nothing to learn or
 * keep in step when you edit the page, and `prefers-reduced-motion` is respected
 * in every one of them.
 */

import * as React from 'react';

export const reduced = (): boolean =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const finePointer = (): boolean =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(pointer: fine)').matches;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false,
  );
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

/* ------------------------------------------------------------------ reveal */

type RevealOptions = {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
};

export function useReveal<T extends HTMLElement = HTMLDivElement>(options: RevealOptions = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = options;
  const ref = React.useRef<T | null>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced() || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { threshold, rootMargin },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, shown };
}

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  variant?: 'up' | 'fade' | 'scale';
  className?: string;
  as?: 'div' | 'li' | 'span';
  id?: string;
};

export function Reveal({ children, delay = 0, variant = 'up', className = '', as = 'div', id }: RevealProps) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const Tag = as as 'div';
  return (
    <Tag
      id={id}
      ref={ref}
      className={`reveal reveal--${variant}${shown ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={{ ['--d' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------- split text */

/**
 * A heading split into words. Each word sits in its own clipped box, so the reveal
 * looks like the line is being uncovered rather than faded in. Put it inside a
 * `Reveal` (or any `.is-in` ancestor) to trigger it.
 */
export function SplitText({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  const root = React.useRef<HTMLSpanElement | null>(null);
  const [lineOf, setLineOf] = React.useState<number[] | null>(null);

  // Words that share a line share one delay, so the heading rises line by line.
  React.useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const measure = () => {
      const items = Array.from(node.querySelectorAll('.split-w')) as HTMLElement[];
      const tops: number[] = [];
      const next = items.map((item) => {
        const top = Math.round(item.offsetTop);
        let line = tops.indexOf(top);
        if (line === -1) {
          tops.push(top);
          line = tops.length - 1;
        }
        return line;
      });
      setLineOf((current) =>
        current && current.length === next.length && current.every((value, i) => value === next[i]) ? current : next,
      );
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text]);

  return (
    <span className="split" ref={root}>
      {words.map((word, index) => (
        <span className="split-w" key={`${word}-${index}`}>
          <span className="split-in" style={{ ['--i' as string]: lineOf?.[index] ?? index }}>
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- count up */

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function useCountUp(target: number, run: boolean, duration = 1400): number {
  const [value, setValue] = React.useState(reduced() ? target : 0);

  React.useEffect(() => {
    if (!run) return;
    if (reduced()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(target * easeOut(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);

  return value;
}

/* ---------------------------------------------------------------- scramble */

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>';

/** Cycles through words, scrambling the letters into place on each change. */
export function useScramble(words: string[], active: boolean, hold = 2100): string {
  const [index, setIndex] = React.useState(0);
  const [text, setText] = React.useState(words[0] ?? '');

  React.useEffect(() => {
    if (!active || words.length === 0) return;
    if (reduced()) {
      setText(words[index] ?? '');
      const still = window.setTimeout(() => setIndex((i) => (i + 1) % words.length), hold);
      return () => window.clearTimeout(still);
    }
    const target = words[index] ?? '';
    const frames = 16;
    let frame = 0;
    let raf = 0;
    const run = () => {
      frame += 1;
      const settled = Math.floor((frame / frames) * target.length);
      const next = target
        .split('')
        .map((letter, position) => {
          if (position < settled || letter === ' ') return letter;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setText(next);
      if (frame < frames) raf = requestAnimationFrame(run);
      else setText(target);
    };
    const kick = window.setTimeout(() => {
      raf = requestAnimationFrame(run);
    }, 340);
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % words.length), hold);
    return () => {
      window.clearTimeout(kick);
      window.clearTimeout(next);
      cancelAnimationFrame(raf);
    };
  }, [index, active, words, hold]);

  return text;
}

/* ---------------------------------------------------------------- magnetic */

/** Pulls an element toward the pointer while it is hovered. */
export function useMagnetic<T extends HTMLElement>(strength = 0.25, max = 10) {
  const ref = React.useRef<T | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!finePointer() || reduced()) return;

    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      const dx = (event.clientX - (box.left + box.width / 2)) * strength;
      const dy = (event.clientY - (box.top + box.height / 2)) * strength;
      node.style.transform = `translate3d(${Math.max(-max, Math.min(max, dx))}px, ${Math.max(-max, Math.min(max, dy))}px, 0)`;
    };
    const reset = () => {
      node.style.transform = '';
    };

    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', reset);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', reset);
      node.style.transform = '';
    };
  }, [strength, max]);

  return ref;
}

/* ------------------------------------------------------------------- tilt */

/** A light 3D tilt that follows the pointer across the element. */
export function useTilt<T extends HTMLElement>(max = 5, lift = 0) {
  const ref = React.useRef<T | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!finePointer() || reduced()) return;

    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width - 0.5;
      const py = (event.clientY - box.top) / box.height - 0.5;
      const raise = lift ? ` translateY(${-lift}px)` : '';
      node.style.transform = `perspective(900px)${raise} rotateX(${-py * max}deg) rotateY(${px * max}deg)`;
    };
    const reset = () => {
      node.style.transform = '';
    };

    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', reset);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', reset);
      node.style.transform = '';
    };
  }, [max, lift]);

  return ref;
}

/* --------------------------------------------------------------- scroll fx */

/** Page scroll as 0 to 1. */
export function useScrollProgress(): number {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let raf = 0;
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

/**
 * Writes `--parallax` (in px, roughly -1..1 of the element's travel through the
 * viewport) onto the element, for CSS to multiply by whatever offset it wants.
 */
export function useParallax<T extends HTMLElement>(range = 1) {
  const ref = React.useRef<T | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced()) return;

    let raf = 0;
    const read = () => {
      const box = node.getBoundingClientRect();
      const centre = box.top + box.height / 2;
      const offset = (centre - window.innerHeight / 2) / window.innerHeight;
      node.style.setProperty('--parallax', String(-offset * range));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [range]);

  return ref;
}

/** Which section is currently in view, for the nav. */
export function useSectionSpy(ids: string[]): string {
  const [active, setActive] = React.useState('');

  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const nodes = ids.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => !!node);
    if (nodes.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [ids]);

  return active;
}

/** Locks body scroll while an overlay is open. */
export function useScrollLock(locked: boolean) {
  React.useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

/** Escape closes whatever is open. */
export function useEscape(handler: () => void, active = true) {
  React.useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handler();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handler, active]);
}
