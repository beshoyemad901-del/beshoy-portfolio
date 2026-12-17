import * as React from 'react';
import { cases, type CaseStudy } from '../content/site';
import { Reveal, SplitText, reduced, useEscape, useScrollLock, useTilt } from '../lib/motion';
import { ArrowRight, CloseMark } from './Marks';
import { Storyboard } from './Storyboard';

type Morph = { item: CaseStudy; from: DOMRect; to: DOMRect; dir: 'open' | 'close' };

const FLIGHT = 560;

function CaseCard({
  item,
  index,
  wide,
  onOpen,
}: {
  item: CaseStudy;
  index: number;
  wide: boolean;
  onOpen: (card: HTMLElement) => void;
}) {
  const tilt = useTilt<HTMLButtonElement>(4, 16);

  return (
    <button
      type="button"
      className={`case${wide ? ' case--wide' : ''}`}
      onClick={(event) => onOpen(event.currentTarget)}
      ref={tilt}
      data-cursor="Read"
      data-case={item.id}
      aria-label={`Read the ${item.brand} case study`}
      style={{ ['--i' as string]: index, ['--tint' as string]: item.tint }}
    >
      <span className="case-media">
        {item.strategy ? (
          // This case carries a strategy deck, so the plate turns over to the deck itself.
          <span className="case-plate case-plate--flip">
            <span className="case-plate-face case-plate-face--front">
              <img src={item.logo} alt={`${item.brand} logo`} loading="lazy" />
            </span>
            <span className="case-plate-face case-plate-face--back">
              <img src={item.strategy.pages[0].src} alt={item.strategy.pages[0].alt} loading="lazy" />
            </span>
          </span>
        ) : (
          <span className="case-plate">
            <img src={item.logo} alt={`${item.brand} logo`} loading="lazy" />
          </span>
        )}
      </span>

      <span className="case-body">
        <span className="case-kind">{item.kind}</span>
        <span className="case-brand">{item.brand}</span>
        {item.strategy ? (
          <span className="case-line">{item.line}</span>
        ) : (
          /* No deck to show: the brief itself turns over and gives the line that answered it. */
          <span className="case-flip">
            <span className="case-page case-page--front">
              <span className="case-line">{item.line}</span>
            </span>
            <span className="case-page case-page--back" aria-hidden="true">
              <span className="case-line">{item.did[0]}</span>
            </span>
          </span>
        )}
        <span className="case-open">
          Read the case
          <ArrowRight size={15} />
        </span>
      </span>
    </button>
  );
}

function CaseSheet({
  item,
  onClose,
  rootRef,
  hideMedia,
}: {
  item: CaseStudy;
  onClose: () => void;
  rootRef: React.MutableRefObject<HTMLDivElement | null>;
  hideMedia: boolean;
}) {
  useScrollLock(true);
  useEscape(onClose);

  // Three or more images: the first one leads at full width, the rest share a row.
  const lead = item.images.length > 2 ? item.images[0] : null;
  const rest = item.images.length > 2 ? item.images.slice(1) : item.images;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.brand} case study`}
      ref={rootRef}
    >
      <button type="button" className="overlay-scrim" onClick={onClose} aria-label="Close case study" />
      <div className={`sheet${hideMedia ? ' is-morphing' : ''}`}>
        <div className="sheet-top">
          <p className="eyebrow">
            <span className="eyebrow-num">Case</span>
            <span className="eyebrow-dash" />
            <span>{item.kind}</span>
          </p>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close case study">
            <CloseMark />
          </button>
        </div>

        <h2 className="sheet-title">{item.brand}</h2>
        <p className="sheet-line">{item.line}</p>

        {lead && (
          <div className="sheet-media is-single">
            <img src={lead.src} alt={lead.alt} loading="lazy" />
          </div>
        )}

        {rest.length > 0 && (
          <div className={`sheet-media${rest.length === 1 ? ' is-single' : ''}`}>
            {rest.map((image) => (
              <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
            ))}
          </div>
        )}

        {item.storyboard && <Storyboard data={item.storyboard} />}

        {item.reel && (
          <div className="sheet-reel">
            <h3 className="sheet-h3">{item.reel.label}</h3>
            <video
              className="sheet-video"
              src={item.reel.src}
              poster={item.reel.poster}
              controls
              playsInline
              preload="metadata"
            />
            <p>{item.reel.note}</p>
          </div>
        )}

        {item.strategy && (
          <div className="sheet-strategy">
            <h3 className="sheet-h3">{item.strategy.label}</h3>
            <img
              className="sheet-strategy-cover"
              src={item.strategy.pages[0].src}
              alt={item.strategy.pages[0].alt}
              loading="lazy"
            />
            <div className="sheet-strategy-grid">
              {item.strategy.pages.slice(1).map((page) => (
                <img key={page.src} src={page.src} alt={page.alt} loading="lazy" />
              ))}
            </div>
            <a className="sheet-strategy-open" href={item.strategy.file} target="_blank" rel="noreferrer">
              <span>
                Open the full deck
                <em>{item.strategy.meta}</em>
              </span>
              <ArrowRight size={16} />
            </a>
          </div>
        )}

        <div className="sheet-cols">
          <div>
            <h3 className="sheet-h3">The challenge</h3>
            <p className="body">{item.challenge}</p>
          </div>
          <div>
            <h3 className="sheet-h3">What I did</h3>
            <ul className="sheet-list">
              {item.did.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sheet-delivered">
          <h3 className="sheet-h3">Delivered</h3>
          <ul className="chips">
            {item.delivered.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Cases() {
  const [active, setActive] = React.useState<CaseStudy | null>(null);
  const [morph, setMorph] = React.useState<Morph | null>(null);
  // The slot the artwork will land in stays empty from the sheet's first paint.
  const [hiding, setHiding] = React.useState(false);
  const pending = React.useRef<{ item: CaseStudy; from: DOMRect } | null>(null);
  const overlay = React.useRef<HTMLDivElement | null>(null);
  const flight = React.useRef<HTMLDivElement | null>(null);

  const openCase = (item: CaseStudy, card: HTMLElement) => {
    if (reduced()) {
      setActive(item);
      return;
    }
    const art = card.querySelector('.case-plate img') as HTMLElement | null;
    const from = (art ?? card).getBoundingClientRect();
    const go = () => {
      pending.current = { item, from };
      setHiding(true);
      setActive(item);
    };
    // The sheet's first still has no height until it decodes, so let it arrive
    // first: the artwork needs a real slot to land in.
    const first = item.images[0]?.src;
    if (!first) {
      go();
      return;
    }
    const preload = new Image();
    let done = false;
    const once = () => {
      if (done) return;
      done = true;
      go();
    };
    preload.onload = once;
    preload.onerror = once;
    preload.src = first;
    if (preload.complete) once();
    window.setTimeout(once, 280);
  };

  const closeCase = React.useCallback(() => {
    const item = active;
    const root = overlay.current;
    if (!item || reduced() || !root) {
      setActive(null);
      return;
    }
    const card = document.querySelector(`.case[data-case="${item.id}"]`) as HTMLElement | null;
    const media = root.querySelector('.sheet-media img') as HTMLElement | null;
    if (!card || !media) {
      setActive(null);
      return;
    }
    const art = card.querySelector('.case-plate img') as HTMLElement | null;
    setMorph({ item, from: (art ?? card).getBoundingClientRect(), to: media.getBoundingClientRect(), dir: 'close' });
  }, [active]);

  // Warm each case's lead still, so a tap finds its landing slot already sized.
  React.useEffect(() => {
    const section = document.getElementById('cases');
    if (!section) return;
    let warmed = false;
    const warm = () => {
      if (warmed) return;
      warmed = true;
      cases.forEach((item) => {
        const src = item.images[0]?.src;
        if (src) {
          const image = new Image();
          image.src = src;
        }
      });
    };
    if (typeof IntersectionObserver === 'undefined') {
      warm();
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        warm();
        io.disconnect();
      }
    }, { rootMargin: '400px' });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // The sheet is on screen: measure where the artwork has to land, then fly it.
  React.useLayoutEffect(() => {
    if (!active || !pending.current) return;
    const { item, from } = pending.current;
    pending.current = null;
    const sheet = overlay.current?.querySelector('.sheet') as HTMLElement | null;
    const still = sheet?.querySelector('.sheet-media img') as HTMLElement | null;
    const to = still?.getBoundingClientRect();
    if (!to || to.height <= 8) {
      // No slot to land in yet: open plainly rather than fly to the wrong place.
      setHiding(false);
      return;
    }
    setMorph({ item, from, to, dir: 'open' });
  }, [active]);

  React.useLayoutEffect(() => {
    const node = flight.current;
    if (!morph || !node) return;
    const start = morph.dir === 'open' ? morph.from : morph.to;
    const end = morph.dir === 'open' ? morph.to : morph.from;
    const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const options: KeyframeAnimationOptions = { duration: FLIGHT, easing, fill: 'both' };

    const box = node.animate(
      [
        { left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px` },
        { left: `${end.left}px`, top: `${end.top}px`, width: `${end.width}px`, height: `${end.height}px` },
      ],
      options,
    );

    const logo = node.querySelector('.case-morph-logo');
    const photo = node.querySelector('.case-morph-photo');
    const swapIn = [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.52 },
      { opacity: 0, offset: 1 },
    ];
    const swapOut = [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.52 },
      { opacity: 1, offset: 1 },
    ];
    const fades: Animation[] = [];
    if (logo && photo) {
      fades.push(logo.animate(morph.dir === 'open' ? swapIn : swapOut, options));
      fades.push(photo.animate(morph.dir === 'open' ? swapOut : swapIn, options));
    }

    const fade = morph.dir === 'close' && overlay.current
      ? overlay.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 300,
          easing: 'linear',
          fill: 'both',
        })
      : null;

    box.onfinish = () => {
      if (morph.dir === 'close') setActive(null);
      setHiding(false);
      setMorph(null);
    };

    return () => {
      box.cancel();
      fades.forEach((item) => item.cancel());
      fade?.cancel();
    };
  }, [morph]);

  return (
    <section className="band band--navy" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">05</span>
            <span className="eyebrow-dash" />
            <span>Case studies</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="cases-title">
            <SplitText text="Five briefs, opened up." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">What the brand needed, what I made, and what shipped. Open one to read it.</p>
        </Reveal>

        <div className="cases">
          {cases.map((item, index) => (
            <Reveal key={item.id} delay={index * 70} className="cases-item">
              <CaseCard
                item={item}
                index={index}
                wide={index === cases.length - 1 && cases.length % 2 === 1}
                onOpen={(card) => openCase(item, card)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <CaseSheet
          item={active}
          onClose={closeCase}
          rootRef={overlay}
          hideMedia={hiding}
        />
      )}

      {morph && (
        <div
          className="case-morph"
          ref={flight}
          aria-hidden="true"
          style={{
            left: `${(morph.dir === 'open' ? morph.from : morph.to).left}px`,
            top: `${(morph.dir === 'open' ? morph.from : morph.to).top}px`,
            width: `${(morph.dir === 'open' ? morph.from : morph.to).width}px`,
            height: `${(morph.dir === 'open' ? morph.from : morph.to).height}px`,
          }}
        >
          <img className="case-morph-logo" src={morph.item.logo} alt="" />
          {morph.item.images[0] && (
            <img className="case-morph-photo" src={morph.item.images[0].src} alt="" />
          )}
        </div>
      )}
    </section>
  );
}
