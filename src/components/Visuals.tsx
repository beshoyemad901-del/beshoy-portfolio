import * as React from 'react';
import { designs } from '../content/designs';
import { Reveal, SplitText, reduced, useEscape, useScrollLock } from '../lib/motion';
import { ArrowLeft, ArrowRight, CloseMark } from './Marks';

type Mode = 'rail' | 'grid';

/* ------------------------------------------------------------------- phone */

const SLIDE_MS = 700;
const STRIP_WINDOW = 3;

/**
 * The phone in the gallery: its screen shows whichever piece is in the middle of
 * the rail. Every frame is the 4:5 shape of the pieces, so a design fills its
 * frame edge to edge, and the phone's own chrome takes up the rest of the
 * screen. The few pieces that are not 4:5 sit whole over a blurred copy of
 * themselves, so the frame is never empty and nothing is cropped. Only a few
 * frames sit in the DOM at a time, and a one-step move rolls like a film strip
 * while a jump lands straight on the piece.
 */
function Phone({ active, total }: { active: number; total: number }) {
  const [index, setIndex] = React.useState(active);
  const [sliding, setSliding] = React.useState(false);

  React.useEffect(() => {
    if (active === index) return;
    const step = (active - index + total) % total;
    if (step !== 1) {
      setSliding(false);
      setIndex(active);
      return;
    }
    setSliding(true);
    const timer = window.setTimeout(() => {
      setIndex(active);
      setSliding(false);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, index, total]);

  React.useEffect(() => {
    for (let i = 1; i <= STRIP_WINDOW; i += 1) {
      const next = designs[(index + i) % total];
      if (next) {
        const preload = new Image();
        preload.src = next.src;
      }
    }
  }, [index, total]);

  const design = designs[index];
  const frames = Array.from({ length: Math.min(STRIP_WINDOW, total) }, (_, i) => designs[(index + i) % total]);

  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-bars">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="phone-bar">
          <span className="phone-back">‹</span>
          <span className="phone-title">Posts</span>
          <span className="phone-more">···</span>
        </div>
        <div className="phone-post">
          <span className="phone-avatar">{design.brand.slice(0, 1)}</span>
          <span className="phone-handle" dir="auto">{design.brand}</span>
          <span className="phone-more">···</span>
        </div>
        <div className="phone-stage">
          <div className={`phone-roll${sliding ? ' is-sliding' : ''}`}>
            {frames.map((frame) => (
              <div className="phone-roll-frame" key={frame.src}>
                <span
                  className="phone-roll-fill"
                  style={{ backgroundImage: `url(${frame.src})` }}
                  aria-hidden="true"
                />
                <img src={frame.src} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
        <div className="phone-actions">
          <span>♡</span>
          <span>◌</span>
          <span>➤</span>
        </div>
        <p className="phone-caption">
          <strong dir="auto">{design.brand}</strong> {design.goal}
        </p>
        <p className="phone-count">
          {index + 1} / {total}
        </p>
        <span className="phone-home" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- lightbox */

type Origin = { left: number; top: number; width: number; height: number };

function Lightbox({
  index,
  origin,
  onClose,
  onStep,
}: {
  index: number;
  origin: Origin | null;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const image = React.useRef<HTMLImageElement | null>(null);
  const design = designs[index];

  useScrollLock(true);
  useEscape(onClose);

  // FLIP: the piece starts at the tile the visitor clicked and settles into place.
  React.useLayoutEffect(() => {
    const node = image.current;
    if (!node || !origin || reduced()) return;
    const target = node.getBoundingClientRect();
    if (!target.width || !target.height) return;
    const dx = origin.left + origin.width / 2 - (target.left + target.width / 2);
    const dy = origin.top + origin.height / 2 - (target.top + target.height / 2);
    const scale = origin.width / target.width;

    node.style.transition = 'none';
    node.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
    node.style.opacity = '0.35';

    const raf = requestAnimationFrame(() => {
      node.style.transition = 'transform 620ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 320ms ease';
      node.style.transform = 'translate(0, 0) scale(1)';
      node.style.opacity = '1';
    });
    return () => cancelAnimationFrame(raf);
  }, [index, origin]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStep]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${design.brand}, ${design.goal}`}>
      <button type="button" className="overlay-scrim" onClick={onClose} aria-label="Close the piece" />

      <div className="lightbox-stage">
        <img ref={image} src={design.src} alt={design.alt} />
      </div>

      <div className="lightbox-bar">
        <p className="lightbox-meta">
          <strong dir="auto">{design.brand}</strong>
          <span>
            {design.goal} · {design.format}
          </span>
        </p>
        <div className="lightbox-actions">
          <span className="lightbox-count">
            {index + 1} / {designs.length}
          </span>
          <button type="button" className="arrow" onClick={() => onStep(-1)} aria-label="Previous piece">
            <ArrowLeft />
          </button>
          <button type="button" className="arrow" onClick={() => onStep(1)} aria-label="Next piece">
            <ArrowRight />
          </button>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <CloseMark />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- visuals */

/**
 * The gallery. The pieces run sideways on every screen: a real horizontal
 * scroller with snap, so a phone swipes it, a trackpad or a mouse wheel over it
 * moves it, and a mouse drags it. The arrow keys and the two buttons walk it a
 * screen at a time. Nothing is pinned and nothing has to be scrolled through
 * vertically, so a visitor can cross ninety pieces with a flick of the wrist.
 * The phone beside it, the caption and the counter all follow the piece in the
 * middle of the rail. Grid mode is the same set laid out flat, for scanning.
 */
export function Visuals() {
  const [mode, setMode] = React.useState<Mode>('rail');
  const [active, setActive] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [lightbox, setLightbox] = React.useState<{ index: number; origin: Origin | null } | null>(null);

  const rail = React.useRef<HTMLDivElement | null>(null);
  const viewport = React.useRef<HTMLDivElement | null>(null);
  const activeRef = React.useRef(0);
  const drag = React.useRef({ x: 0, left: 0, moved: false });
  const swallow = React.useRef(false);

  const read = React.useCallback(() => {
    const node = viewport.current;
    const strip = rail.current;
    if (!node || !strip) return;
    const max = node.scrollWidth - node.clientWidth;
    setProgress(max <= 0 ? 0 : Math.min(1, Math.max(0, node.scrollLeft / max)));
    setAtStart(node.scrollLeft <= 2);
    setAtEnd(node.scrollLeft >= max - 2);

    // The piece at the left edge of the strip is the one being looked at.
    const focus = node.scrollLeft + 24;
    let nearest = 0;
    let best = Infinity;
    Array.from(strip.children).forEach((child, index) => {
      const element = child as HTMLElement;
      const gap = Math.abs(element.offsetLeft + element.offsetWidth / 2 - focus);
      if (gap < best) {
        best = gap;
        nearest = index;
      }
    });
    if (nearest !== activeRef.current) {
      activeRef.current = nearest;
      setActive(nearest);
    }
  }, []);

  React.useEffect(() => {
    if (mode !== 'rail') return;
    const node = viewport.current;
    if (!node) return;
    read();
    const onScroll = () => read();
    node.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onScroll) : null;
    observer?.observe(node);
    return () => {
      node.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
    };
  }, [mode, read]);

  // A vertical wheel over the rail walks it a screen at a time, and once it
  // runs out the page carries on scrolling as usual.
  React.useEffect(() => {
    if (mode !== 'rail') return;
    const node = viewport.current;
    if (!node) return;
    let acc = 0;
    let lock = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const max = node.scrollWidth - node.clientWidth;
      if (max <= 0) return;
      const forward = event.deltaY > 0;
      const left = node.scrollLeft <= 1;
      const right = node.scrollLeft >= max - 1;
      if ((forward && right) || (!forward && left)) return;
      event.preventDefault();
      const now = performance.now();
      if (now < lock) return;
      acc += event.deltaY;
      if (Math.abs(acc) < 50) return;
      acc = 0;
      lock = now + 380;
      node.scrollBy({ left: (forward ? 1 : -1) * node.clientWidth * 0.82, behavior: 'smooth' });
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [mode]);

  // Mouse drag. Touch and pen already scroll a scroller on their own.
  React.useEffect(() => {
    if (!dragging) return;
    const move = (event: PointerEvent) => {
      const node = viewport.current;
      if (!node) return;
      const dx = event.clientX - drag.current.x;
      if (Math.abs(dx) > 5) drag.current.moved = true;
      node.scrollLeft = drag.current.left - dx;
    };
    const stop = () => {
      setDragging(false);
      if (drag.current.moved) swallow.current = true;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, [dragging]);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = viewport.current;
    if (!node || event.pointerType === 'touch' || event.button !== 0) return;
    swallow.current = false;
    drag.current = { x: event.clientX, left: node.scrollLeft, moved: false };
    setDragging(true);
  };

  const centre = (index: number) => {
    const node = viewport.current;
    const strip = rail.current;
    if (!node || !strip) return;
    const element = strip.children[index] as HTMLElement | undefined;
    if (!element) return;
    node.scrollTo({ left: element.offsetLeft - (node.clientWidth - element.offsetWidth) / 2, behavior: 'smooth' });
  };

  const page = (direction: 1 | -1) => {
    const node = viewport.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.max(280, node.clientWidth * 0.82), behavior: 'smooth' });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      page(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      page(-1);
    }
  };

  const open = (index: number, element: HTMLElement) => {
    const box = element.getBoundingClientRect();
    setLightbox({ index, origin: { left: box.left, top: box.top, width: box.width, height: box.height } });
  };

  const step = React.useCallback((direction: 1 | -1) => {
    setLightbox((current) => {
      if (!current) return current;
      const next = (current.index + direction + designs.length) % designs.length;
      activeRef.current = next;
      setActive(next);
      return { index: next, origin: null };
    });
  }, []);

  const close = () => {
    setLightbox(null);
    const target = activeRef.current;
    requestAnimationFrame(() => centre(target));
  };

  return (
    <section
      className={`band band--navy visuals${mode === 'grid' ? ' is-grid' : ''}`}
      id="work"
      aria-labelledby="visuals-title"
    >
      <div className="visuals-stage">
        <div className="wrap visuals-head">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-num">07</span>
              <span className="eyebrow-dash" />
              <span>Visuals</span>
            </p>
          </Reveal>

          <div className="visuals-head-row">
            <Reveal delay={50}>
              <h2 className="h2" id="visuals-title">
                <SplitText text={`${designs.length} pieces, one voice.`} />
              </h2>
            </Reveal>

            <div className="visuals-tools">
              <Reveal variant="fade" delay={80}>
                <p className="visuals-lede">
                  Campaign and social design, from the first idea to the exported file. Drag sideways, or open
                  a piece full screen.
                </p>
              </Reveal>
              <div className="toggle" role="group" aria-label="Gallery layout">
                <button type="button" className={mode === 'rail' ? 'is-on' : ''} onClick={() => setMode('rail')} aria-pressed={mode === 'rail'}>
                  Rail
                </button>
                <button type="button" className={mode === 'grid' ? 'is-on' : ''} onClick={() => setMode('grid')} aria-pressed={mode === 'grid'}>
                  Grid
                </button>
              </div>
            </div>
          </div>
        </div>

        {mode === 'rail' ? (
          <>
            <div className="visuals-body">
              <div className="visuals-side">
                <Phone active={active} total={designs.length} />
              </div>

              <div
                className={`rail-viewport${dragging ? ' is-dragging' : ''}`}
                ref={viewport}
                tabIndex={0}
                role="region"
                aria-label="Visual work, drag or use the arrow keys to move sideways"
                onKeyDown={onKeyDown}
              >
                <div
                  className={`rail${dragging ? ' is-dragging' : ''}`}
                  ref={rail}
                  onPointerDown={startDrag}
                  onClickCapture={(event) => {
                    if (!swallow.current) return;
                    swallow.current = false;
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                >
                  {designs.map((design, index) => (
                    <button
                      key={design.src}
                      type="button"
                      className={`tile${index === active ? ' is-active' : ''}`}
                      onClick={(event) => open(index, event.currentTarget)}
                      aria-label={`Open ${design.brand}, ${design.goal}`}
                      data-cursor="Open"
                    >
                      <span className="tile-img">
                        <img src={design.src} alt={design.alt} loading="lazy" decoding="async" />
                      </span>
                      <span className="tile-label">
                        <strong dir="auto">{design.brand}</strong>
                        <span>
                          {design.goal} · {design.format}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="wrap rail-foot">
              <div className="rail-bar" aria-hidden="true">
                <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
              </div>
              <div className="rail-foot-row">
                <p className="rail-now">
                  <em>{String(active + 1).padStart(2, '0')}</em>
                  <span>/ {designs.length}</span>
                </p>
                <div className="rail-arrows">
                  <button type="button" className="arrow" onClick={() => page(-1)} disabled={atStart} aria-label="Previous work">
                    <ArrowLeft />
                  </button>
                  <button type="button" className="arrow" onClick={() => page(1)} disabled={atEnd} aria-label="Next work">
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="wrap">
            <div className="masonry">
              {designs.map((design, index) => (
                <button
                  key={design.src}
                  type="button"
                  className={`masonry-item${index === active ? ' is-active' : ''}`}
                  onClick={(event) => open(index, event.currentTarget)}
                  aria-label={`Open ${design.brand}, ${design.goal}`}
                  data-cursor="Open"
                >
                  <img src={design.src} alt={design.alt} loading="lazy" />
                  <span className="masonry-label">
                    <span dir="auto">{design.brand}</span> · {design.goal}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox
          index={lightbox.index}
          origin={lightbox.origin}
          onClose={close}
          onStep={step}
        />
      )}
    </section>
  );
}
