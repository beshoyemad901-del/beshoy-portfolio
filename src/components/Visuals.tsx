import * as React from 'react';
import { designs } from '../content/designs';
import { Reveal, SplitText, reduced, useEscape, useMediaQuery, useScrollLock } from '../lib/motion';
import { ArrowLeft, ArrowRight, CloseMark } from './Marks';

type Mode = 'rail' | 'grid';

/* ------------------------------------------------------------------- phone */

const FRAME_PACE = 1900;
const SLIDE_MS = 700;
const SELECT_HOLD = 5200;
const STRIP_WINDOW = 3;

/**
 * The phone in the gallery: its screen rolls through the designs like a film
 * strip. Every frame is the 4:5 shape of the pieces, so a design fills its
 * frame edge to edge, and the phone's own chrome takes up the rest of the
 * screen. The few pieces that are not 4:5 sit whole over a blurred copy of
 * themselves, so the frame is never empty and nothing is cropped. Only a few
 * frames sit in the DOM at a time, and it only runs while the phone is on
 * screen. Picking a piece from the rail jumps the strip to that piece, holds it
 * long enough to read, and tells the section which piece is showing.
 */
function Phone({
  active,
  total,
  onIndex,
}: {
  active: number;
  total: number;
  onIndex?: (index: number) => void;
}) {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = React.useState(active);
  const [sliding, setSliding] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const [onScreen, setOnScreen] = React.useState(false);
  const holdUntil = React.useRef(0);
  const still = React.useMemo(() => reduced(), []);

  React.useEffect(() => {
    setIndex(active);
    setSliding(false);
    holdUntil.current = performance.now() + SELECT_HOLD;
  }, [active]);

  React.useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setOnScreen(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => setOnScreen(entries[0].isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (still || hover || !onScreen || sliding) return;
    let timer = 0;
    const tick = () => {
      const wait = holdUntil.current - performance.now();
      if (wait > 0) {
        timer = window.setTimeout(tick, wait + 40);
        return;
      }
      setSliding(true);
    };
    timer = window.setTimeout(tick, FRAME_PACE);
    return () => window.clearTimeout(timer);
  }, [still, hover, onScreen, sliding, index]);

  React.useEffect(() => {
    if (!sliding) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % total);
      setSliding(false);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [sliding, total]);

  React.useEffect(() => {
    onIndex?.(index);
  }, [index, onIndex]);

  React.useEffect(() => {
    for (let i = STRIP_WINDOW; i < STRIP_WINDOW + 2; i += 1) {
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
    <div
      className="phone"
      aria-hidden="true"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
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
        <div className="phone-stage" ref={stageRef}>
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
 * The gallery. On a wide screen the rail is pinned: the section is made as tall as
 * the rail is wide, and vertical scroll is translated into horizontal movement,
 * with the phone on the left keeping pace with whichever piece is in the middle.
 * On a phone, and in grid mode, it is an ordinary scroll.
 */
export function Visuals() {
  const [mode, setMode] = React.useState<Mode>('rail');
  const [active, setActive] = React.useState(0);
  const [shown, setShown] = React.useState(0);
  const [lightbox, setLightbox] = React.useState<{ index: number; origin: Origin | null } | null>(null);
  const [distance, setDistance] = React.useState(0);

  const wide = useMediaQuery('(min-width: 900px)');
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const pinned = mode === 'rail' && wide && !still;

  const section = React.useRef<HTMLElement | null>(null);
  const rail = React.useRef<HTMLDivElement | null>(null);
  const centres = React.useRef<number[]>([]);
  const distanceRef = React.useRef(0);
  const activeRef = React.useRef(0);

  const measure = React.useCallback(() => {
    const node = rail.current;
    if (!node) return;
    const viewport = node.parentElement?.clientWidth ?? window.innerWidth;
    const total = node.scrollWidth;
    const next = Math.max(0, total - viewport);
    distanceRef.current = next;
    setDistance(next);
    centres.current = Array.from(node.children).map((child) => {
      const element = child as HTMLElement;
      return element.offsetLeft + element.offsetWidth / 2;
    });
  }, []);

  React.useEffect(() => {
    measure();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (observer && rail.current) observer.observe(rail.current);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, mode, wide]);

  React.useEffect(() => {
    if (!pinned) {
      if (rail.current) rail.current.style.transform = '';
      return;
    }
    let raf = 0;
    const read = () => {
      const sectionNode = section.current;
      const railNode = rail.current;
      if (!sectionNode || !railNode) return;
      const travel = sectionNode.offsetHeight - window.innerHeight;
      const top = sectionNode.getBoundingClientRect().top;
      const progress = travel <= 0 ? 0 : Math.min(1, Math.max(0, -top / travel));
      railNode.style.transform = `translate3d(${-progress * distanceRef.current}px, 0, 0)`;

      const viewport = railNode.parentElement?.clientWidth ?? window.innerWidth;
      const focus = progress * distanceRef.current + viewport / 2;
      let nearest = 0;
      let best = Infinity;
      centres.current.forEach((centre, index) => {
        const gap = Math.abs(centre - focus);
        if (gap < best) {
          best = gap;
          nearest = index;
        }
      });
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        setActive(nearest);
      }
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
  }, [pinned, distance]);

  const open = (index: number, element: HTMLElement) => {
    const box = element.getBoundingClientRect();
    setLightbox({ index, origin: { left: box.left, top: box.top, width: box.width, height: box.height } });
  };

  const step = React.useCallback((direction: 1 | -1) => {
    setLightbox((current) => {
      if (!current) return current;
      const next = (current.index + direction + designs.length) % designs.length;
      setActive(next);
      return { index: next, origin: null };
    });
  }, []);

  const page = (direction: 1 | -1) => {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.max(260, node.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <section
      className={`band band--navy visuals${pinned ? ' is-pinned' : ''}${mode === 'grid' ? ' is-grid' : ''}`}
      id="work"
      ref={section}
      aria-labelledby="visuals-title"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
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
                  Campaign and social design, from the first idea to the exported file. Scroll through, or open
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
          <div className="visuals-body">
            <div className="visuals-side">
              <Phone active={active} total={designs.length} onIndex={setShown} />
              <p className="visuals-caption">
                <strong dir="auto">{designs[shown].brand}</strong>
                <span>
                  {designs[shown].goal} · {designs[shown].format}
                </span>
              </p>
            </div>

            <div className="rail-viewport">
              <div className="rail" ref={rail}>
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

              {!pinned && (
                <div className="rail-arrows">
                  <button type="button" className="arrow" onClick={() => page(-1)} aria-label="Previous work">
                    <ArrowLeft />
                  </button>
                  <button type="button" className="arrow" onClick={() => page(1)} aria-label="Next work">
                    <ArrowRight />
                  </button>
                </div>
              )}
            </div>
          </div>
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
          onClose={() => setLightbox(null)}
          onStep={step}
        />
      )}
    </section>
  );
}
