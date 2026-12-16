import * as React from 'react';
import { cases, type CaseStudy } from '../content/site';
import { Reveal, SplitText, useEscape, useScrollLock, useTilt } from '../lib/motion';
import { ArrowRight, CloseMark } from './Marks';

function CaseCard({ item, index, wide, onOpen }: { item: CaseStudy; index: number; wide: boolean; onOpen: () => void }) {
  const tilt = useTilt<HTMLButtonElement>(4, 16);

  return (
    <button
      type="button"
      className={`case${wide ? ' case--wide' : ''}`}
      onClick={onOpen}
      ref={tilt}
      data-cursor="Read"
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

function CaseSheet({ item, onClose }: { item: CaseStudy; onClose: () => void }) {
  useScrollLock(true);
  useEscape(onClose);

  // Three or more images: the first one leads at full width, the rest share a row.
  const lead = item.images.length > 2 ? item.images[0] : null;
  const rest = item.images.length > 2 ? item.images.slice(1) : item.images;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={`${item.brand} case study`}>
      <button type="button" className="overlay-scrim" onClick={onClose} aria-label="Close case study" />
      <div className="sheet">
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
                onOpen={() => setActive(item)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {active && <CaseSheet item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
