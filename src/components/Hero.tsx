import * as React from 'react';
import { contact, cycleWords, heroCollage, stats, videos } from '../content/site';
import { designs } from '../content/designs';
import { useCountUp, useMagnetic, useParallax, useScramble } from '../lib/motion';
import { ArrowDown, WhatsAppMark } from './Marks';

/** How far each collage tile drifts, relative to the others. */
const TILE_DRIFT = [-0.85, 0.6, -0.45, 1.05, -1.15, 0.75, -0.65, 0.5];

const numberText = (value: number, decimals?: number) =>
  decimals ? value.toFixed(decimals) : String(Math.round(value));

function Stat({ value, suffix, label, decimals, run }: { value: number; suffix: string; label: string; decimals?: number; run: boolean }) {
  const current = useCountUp(value, run);
  return (
    <div className="stat">
      <span className="stat-value">
        {numberText(current, decimals)}
        <span className="stat-suffix">{suffix}</span>
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/**
 * The hero. The name builds letter by letter, the collage drifts with the scroll,
 * the cycling word scrambles into each new value and the numbers count up once.
 */
export function Hero() {
  const section = useParallax<HTMLElement>(1);
  const [ready, setReady] = React.useState(false);
  const word = useScramble(cycleWords, ready);
  const primary = useMagnetic<HTMLAnchorElement>(0.28, 10);
  const secondary = useMagnetic<HTMLAnchorElement>(0.2, 7);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 620);
    return () => window.clearTimeout(timer);
  }, []);

  // The piece count is read from the content files, so it cannot go stale.
  const heroStats = React.useMemo(
    () => [...stats, { value: designs.length + videos.length, suffix: '', label: 'Pieces of work on this page', decimals: 0 }],
    [],
  );

  const scrollToWork = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('work');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="top" ref={section} aria-labelledby="hero-name">
      <div className="hero-collage" aria-hidden="true">
        {heroCollage.map((src, index) => (
          <span
            className={`hero-tile hero-tile--${index + 1}`}
            key={src}
            style={{ ['--drift' as string]: TILE_DRIFT[index] }}
          >
            <img src={src} alt="" loading="eager" decoding="async" />
          </span>
        ))}
      </div>

      <div className="wrap hero-inner">
        <div className="hero-topline">
          <p className="eyebrow">
            <span className="eyebrow-num">01</span>
            <span className="eyebrow-dash" />
            <span>Senior Content Creator</span>
          </p>
          <p className="hero-where">Cairo · Egypt &amp; KSA</p>
        </div>

        <h1 className="hero-name" id="hero-name">
          <span className="hero-line">
            {'BESHOY'.split('').map((letter, index) => (
              <span className="hero-letter" key={`a-${index}`} style={{ ['--i' as string]: index }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="hero-line">
            {'SHALABY'.split('').map((letter, index) => (
              <span className="hero-letter" key={`b-${index}`} style={{ ['--i' as string]: index + 7 }}>
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero-cycle">
          <span className="hero-cycle-label">I work on</span>
          <span className="hero-cycle-word">{word}</span>
          <span className="hero-cycle-caret" aria-hidden="true" />
        </p>

        <p className="hero-lede">
          Content strategy, copy, calendars and reels for brands in Egypt and Saudi Arabia. 25+ brands, in
          Arabic and English.
        </p>

        <div className="hero-actions">
          <a className="btn btn--accent" href="#work" onClick={scrollToWork} ref={primary}>
            See the work
            <ArrowDown />
          </a>
          <a className="btn btn--ghost" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" ref={secondary}>
            <WhatsAppMark />
            WhatsApp me
          </a>
        </div>

        <div className="hero-stats">
          {heroStats.map((stat) => (
            <Stat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.decimals}
              run={ready}
            />
          ))}
        </div>
      </div>

      <span className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-text">Scroll</span>
        <span className="hero-scroll-line" />
      </span>
    </section>
  );
}
