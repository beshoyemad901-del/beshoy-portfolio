import * as React from 'react';
import { cases, type CaseStudy } from '../content/site';
import { Reveal, SplitText, useEscape, useScrollLock, useTilt } from '../lib/motion';
import { ArrowRight, CloseMark } from './Marks';

function CaseCard({ item, index, onOpen }: { item: CaseStudy; index: number; onOpen: () => void }) {
  const tilt = useTilt<HTMLButtonElement>(4);

  return (
    <button
      type="button"
      className={`case${item.images.length === 0 ? ' is-type' : ''}`}
      onClick={onOpen}
      ref={tilt}
      data-cursor="Read"
      aria-label={`Read the ${item.brand} case study`}
      style={{ ['--i' as string]: index }}
    >
      {item.images.length > 0 ? (
        <span className="case-media">
          <img src={item.images[0].src} alt={item.images[0].alt} loading="lazy" />
        </span>
      ) : (
        <span className="case-type" aria-hidden="true">
          <span className="case-type-head">
            <span className="case-type-word">{item.brand}</span>
            <span className="case-type-sub">{item.kind}</span>
          </span>
          <span className="case-type-quote">{item.challenge}</span>
          <span className="case-type-rule" />
          <span className="case-type-list">
            {item.delivered.map((line) => (
              <span className="case-type-item" key={line}>
                {line}
              </span>
            ))}
          </span>
        </span>
      )}

      <span className="case-body">
        <span className="case-kind">{item.kind}</span>
        <span className="case-brand">{item.brand}</span>
        <span className="case-line">{item.line}</span>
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
            <SplitText text="Four briefs, opened up." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">What the brand needed, what I made, and what shipped. Open one to read it.</p>
        </Reveal>

        <div className="cases">
          {cases.map((item, index) => (
            <Reveal key={item.id} delay={index * 70}>
              <CaseCard item={item} index={index} onOpen={() => setActive(item)} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && <CaseSheet item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
