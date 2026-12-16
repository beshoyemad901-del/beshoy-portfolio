import * as React from 'react';
import { designs } from '../content/designs';
import { Reveal, SplitText, reduced, useEscape, useScrollLock } from '../lib/motion';
import { ArrowLeft, ArrowRight, CloseMark } from './Marks';

type Mode = 'rail' | 'grid';

/* ------------------------------------------------------------------- phone */

const SLIDE_MS = 700;
const HOLD_MS = 2600;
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
function Phone({ total, onIndex }: { total: number; onIndex?: (index: number) => void }) {
  const root = React.useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = React.useState(0);
  const [sliding, setSliding] = React.useState(false);
  const [inView, setInView] = React.useState(true);

  React.useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.2 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // One frame turns, then the strip resets under the piece that arrived.
  React.useEffect(() => {
    if (!sliding) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % total);
      setSliding(false);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [sliding, total]);

  // Its own clock: the rail neither drives the roll nor stops it.
  React.useEffect(() => {
    if (!inView || sliding || reduced()) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) setSliding(true);
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [inView, sliding, index]);

  React.useEffect(() => {
    onIndex?.(index);
  }, [index, onIndex]);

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
    <div className="phone" aria-hidden="true" ref={root}>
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
  rectFor,
  onClose,
  onStep,
}: {
  index: number;
  origin: Origin | null;
  rectFor: (index: number) => Origin | null;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const image = React.useRef<HTMLImageElement | null>(null);
  const leaving = React.useRef(false);
  const [closing, setClosing] = React.useState(false);
  const design = designs[index];

  useScrollLock(true);

  // Closing runs the open move backwards: the piece shrinks back onto its tile.
  const requestClose = React.useCallback(() => {
    if (leaving.current) return;
    const node = image.current;
    const target = rectFor(index);
    if (!node || !target || reduced()) {
      leaving.current = true;
      onClose();
      return;
    }
    const box = node.getBoundingClientRect();
    if (!box.width || !box.height) {
      leaving.current = true;
      onClose();
      return;
    }
    leaving.current = true;
    setClosing(true);
    const dx = target.left + target.width / 2 - (box.left + box.width / 2);
    const dy = target.top + target.height / 2 - (box.top + box.height / 2);
    const scale = target.width / box.width;
    node.style.transition = 'transform 470ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease 150ms';
    node.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
    node.style.opacity = '0.1';
    window.setTimeout(onClose, 430);
  }, [index, rectFor, onClose]);

  useEscape(requestClose);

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
    <div
      className={`lightbox${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${design.brand}, ${design.goal}`}
    >
      <button type="button" className="overlay-scrim" onClick={requestClose} aria-label="Close the piece" />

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
          <button type="button" className="arrow" onClick={() => onStep(-1)} aria-label="Previous piece">
            <ArrowLeft />
          </button>
          <button type="button" className="arrow" onClick={() => onStep(1)} aria-label="Next piece">
            <ArrowRight />
          </button>
          <button type="button" className="close-btn" onClick={requestClose} aria-label="Close">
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
  const [shown, setShown] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [gliding, setGliding] = React.useState(false);
  const [lightbox, setLightbox] = React.useState<{ index: number; origin: Origin | null } | null>(null);

  const rail = React.useRef<HTMLDivElement | null>(null);
  const viewport = React.useRef<HTMLDivElement | null>(null);
  const section = React.useRef<HTMLElement | null>(null);
  const activeRef = React.useRef(0);
  const swallow = React.useRef(false);

  /** Where a piece sits on screen right now, so the full-screen view can grow out of it. */
  const rectFor = React.useCallback((index: number): Origin | null => {
    const root = section.current;
    if (!root) return null;
    const nodes = root.querySelectorAll<HTMLElement>('.tile, .masonry-item');
    const node = nodes[index];
    if (!node) return null;
    const box = node.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    return { left: box.left, top: box.top, width: box.width, height: box.height };
  }, []);

  /**
   * The drag: the strip leans into the direction it is moving, and it keeps
   * going after the finger or the mouse lets go, slowing down and settling on
   * the nearest piece. Touch and mouse share the same path, so the rail feels
   * the same on a phone as it does on a laptop. Reduced motion gets none of it.
   */
  const glide = React.useRef({
    active: false,
    pending: false,
    pointerId: -1,
    x: 0,
    y: 0,
    left: 0,
    moved: false,
    lastX: 0,
    lastT: 0,
    vel: 0,
    inertia: 0,
    skew: 0,
    calm: false,
    raf: 0,
  });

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

  // Drag, momentum and the lean of the strip. Touch and mouse go through the
  // same pointer path, so a phone flick and a mouse flick feel alike.
  React.useEffect(() => {
    if (mode !== 'rail') return;
    const node = viewport.current;
    const strip = rail.current;
    if (!node || !strip) return;
    const g = glide.current;

    // Let the rail come to rest on a piece instead of between two of them.
    const settle = () => {
      const tiles = Array.from(strip.children) as HTMLElement[];
      if (!tiles.length) return;
      let target = tiles[0];
      let best = Infinity;
      for (const tile of tiles) {
        const gap = Math.abs(tile.offsetLeft - node.scrollLeft);
        if (gap < best) {
          best = gap;
          target = tile;
        }
      }
      const max = node.scrollWidth - node.clientWidth;
      node.scrollTo({ left: Math.max(0, Math.min(max, target.offsetLeft)), behavior: g.calm ? 'auto' : 'smooth' });
      window.setTimeout(() => setGliding(false), 380);
    };

    const paint = () => {
      g.raf = 0;
      if (!g.active && Math.abs(g.inertia) > 0.04) {
        const max = node.scrollWidth - node.clientWidth;
        let left = node.scrollLeft + g.inertia * 16.7;
        if (left <= 0 || left >= max) {
          left = Math.max(0, Math.min(max, left));
          g.inertia = 0;
        }
        node.scrollLeft = left;
        g.inertia *= 0.945;
        if (Math.abs(g.inertia) <= 0.04) {
          g.inertia = 0;
          settle();
        }
      }
      const speed = g.calm ? 0 : g.active ? g.vel : g.inertia;
      const target = Math.max(-10, Math.min(10, speed * 6.5));
      g.skew += (target - g.skew) * 0.22;
      strip.style.transform = Math.abs(g.skew) < 0.04 ? '' : `skewX(${g.skew.toFixed(2)}deg)`;
      if (g.active || Math.abs(g.inertia) > 0.04 || Math.abs(g.skew) > 0.04) {
        g.raf = requestAnimationFrame(paint);
      } else {
        strip.style.transform = '';
      }
    };

    const kick = () => {
      if (!g.raf) g.raf = requestAnimationFrame(paint);
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      // Reduced motion keeps the drag itself and drops the lean and the glide.
      g.calm = reduced();
      g.pending = true;
      g.active = false;
      g.moved = false;
      g.pointerId = event.pointerId;
      g.x = event.clientX;
      g.y = event.clientY;
      g.left = node.scrollLeft;
      g.lastX = event.clientX;
      g.lastT = performance.now();
      g.vel = 0;
      g.inertia = 0;
      swallow.current = false;
    };

    const move = (event: PointerEvent) => {
      if (!g.pending || event.pointerId !== g.pointerId) return;
      const dx = event.clientX - g.x;
      const dy = event.clientY - g.y;
      if (!g.active) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        // A vertical gesture is the page scrolling, not the rail.
        if (Math.abs(dy) > Math.abs(dx)) {
          g.pending = false;
          return;
        }
        g.active = true;
        setDragging(true);
        setGliding(true);
        try {
          node.setPointerCapture(event.pointerId);
        } catch {
          /* the pointer is already gone */
        }
      }
      if (event.cancelable) event.preventDefault();
      if (Math.abs(dx) > 6) g.moved = true;
      node.scrollLeft = g.left - dx;
      if (g.calm) {
        kick();
        return;
      }
      const now = performance.now();
      // Pointer events can land in the same millisecond, so keep a floor on dt
      // and a ceiling on the throw: a flick reads as a flick, not a jump.
      const dt = Math.max(1, now - g.lastT);
      const step = Math.max(-6, Math.min(6, -(event.clientX - g.lastX) / dt));
      g.vel = g.vel * 0.55 + step * 0.45;
      g.lastX = event.clientX;
      g.lastT = now;
      kick();
    };

    const up = (event: PointerEvent) => {
      if (event.pointerId !== g.pointerId) return;
      g.pending = false;
      if (!g.active) return;
      g.active = false;
      setDragging(false);
      swallow.current = g.moved;
      // A touch drag never fires a click, so clear the guard on its own.
      if (g.moved) {
        window.setTimeout(() => {
          swallow.current = false;
        }, 400);
      }
      g.inertia = !g.calm && g.moved && Math.abs(g.vel) > 0.05 ? g.vel : 0;
      if (g.inertia) kick();
      else settle();
    };

    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move, { passive: false });
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
    return () => {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      if (g.raf) cancelAnimationFrame(g.raf);
      g.raf = 0;
      g.active = false;
      g.pending = false;
      strip.style.transform = '';
    };
  }, [mode]);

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
      ref={section}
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
                <SplitText text="Every piece, one voice." />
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
                <Phone total={designs.length} onIndex={setShown} />
                <p className="visuals-caption">
                  <strong dir="auto">{designs[shown].brand}</strong>
                  <span>
                    {designs[shown].goal} · {designs[shown].format}
                  </span>
                </p>
              </div>

              <div
                className={`rail-viewport${dragging ? ' is-dragging' : ''}${gliding ? ' is-gliding' : ''}`}
                ref={viewport}
                tabIndex={0}
                role="region"
                aria-label="Visual work, drag or use the arrow keys to move sideways"
                onKeyDown={onKeyDown}
              >
                <div
                  className={`rail${dragging ? ' is-dragging' : ''}`}
                  ref={rail}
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
          rectFor={rectFor}
          onClose={close}
          onStep={step}
        />
      )}
    </section>
  );
}
