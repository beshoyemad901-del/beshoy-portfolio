import * as React from 'react';
import { contact, cycleWords, stats } from '../content/site';
import { reduced, useCountUp, useMagnetic, useParallax, useScramble } from '../lib/motion';
import { ArrowDown, WhatsAppMark } from './Marks';

/**
 * The hero's backdrop: a slow field of thought bubbles, the word "creative" and
 * one line-drawn bulb that warms up. Pure CSS transforms, nothing to script.
 */
type Bubble = {
  x: string;
  y: string;
  size: number;
  tone: 'ring' | 'orange' | 'fill' | 'dot' | 'thought';
  dur: number;
  delay: number;
  rise: number;
  sway: number;
};

const FIELD: Bubble[] = [
  { x: '7%', y: '16%', size: 9, tone: 'dot', dur: 46, delay: 8, rise: 24, sway: 9 },
  { x: '17%', y: '31%', size: 22, tone: 'thought', dur: 62, delay: 21, rise: 30, sway: 12 },
  { x: '12%', y: '58%', size: 5, tone: 'dot', dur: 38, delay: 3, rise: 18, sway: 7 },
  { x: '23%', y: '74%', size: 13, tone: 'orange', dur: 54, delay: 30, rise: 26, sway: 10 },
  { x: '31%', y: '13%', size: 7, tone: 'dot', dur: 42, delay: 12, rise: 20, sway: 6 },
  { x: '38%', y: '46%', size: 4, tone: 'dot', dur: 34, delay: 18, rise: 15, sway: 5 },
  { x: '45%', y: '22%', size: 18, tone: 'ring', dur: 68, delay: 26, rise: 32, sway: 14 },
  { x: '52%', y: '63%', size: 8, tone: 'dot', dur: 40, delay: 5, rise: 22, sway: 8 },
  { x: '58%', y: '34%', size: 11, tone: 'fill', dur: 58, delay: 33, rise: 24, sway: 11 },
  { x: '64%', y: '76%', size: 6, tone: 'dot', dur: 44, delay: 9, rise: 19, sway: 7 },
  { x: '71%', y: '17%', size: 24, tone: 'thought', dur: 72, delay: 40, rise: 34, sway: 15 },
  { x: '76%', y: '52%', size: 9, tone: 'orange', dur: 50, delay: 14, rise: 23, sway: 9 },
  { x: '83%', y: '28%', size: 5, tone: 'dot', dur: 36, delay: 22, rise: 16, sway: 6 },
  { x: '88%', y: '68%', size: 15, tone: 'ring', dur: 64, delay: 7, rise: 28, sway: 12 },
  { x: '93%', y: '40%', size: 7, tone: 'dot', dur: 48, delay: 27, rise: 21, sway: 8 },
  { x: '35%', y: '86%', size: 10, tone: 'fill', dur: 56, delay: 36, rise: 25, sway: 10 },
  { x: '67%', y: '90%', size: 5, tone: 'dot', dur: 39, delay: 11, rise: 17, sway: 6 },
  { x: '4%', y: '84%', size: 12, tone: 'orange', dur: 60, delay: 24, rise: 27, sway: 11 },
];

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
  const word = useScramble(cycleWords, ready && !reduced());
  const primary = useMagnetic<HTMLAnchorElement>(0.28, 10);
  const secondary = useMagnetic<HTMLAnchorElement>(0.2, 7);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 620);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToWork = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('work');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="top" ref={section} aria-labelledby="hero-name">
      <div className="hero-field" aria-hidden="true">
        {FIELD.map((bubble, index) => (
          <span
            className={`hero-bubble hero-bubble--${bubble.tone}`}
            key={`bubble-${index}`}
            style={{
              left: bubble.x,
              top: bubble.y,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              ['--dur' as string]: `${bubble.dur}s`,
              ['--delay' as string]: `-${bubble.delay}s`,
              ['--rise' as string]: `${bubble.rise}px`,
              ['--sway' as string]: `${bubble.sway}px`,
            }}
          />
        ))}

        <span className="hero-field-word">creative</span>

        <span className="hero-bulb">
          <span className="hero-bulb-halo" />
          <svg viewBox="0 0 64 64" className="hero-bulb-svg" aria-hidden="true">
            <path
              className="hero-bulb-glass"
              d="M32 9.6c9 0 16.1 6.9 16.1 15.3 0 5.7-3.2 9.3-5.9 12.1-1.4 1.5-2.2 3-2.5 5.1H24.3c-.3-2.1-1.1-3.6-2.5-5.1-2.7-2.8-5.9-6.4-5.9-12.1C15.9 16.5 23 9.6 32 9.6Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              className="hero-bulb-filament"
              d="M26.2 33.4l3.1-5.6 3.2 4.4 3-4.4 3.1 5.6"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="hero-bulb-base"
              d="M24.8 45.4h14.4M26.6 49.2h10.8M29 53h6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              className="hero-bulb-rays"
              d="M32 3.4v3.2M15.4 10.2l2.3 2.3M48.6 10.2l-2.3 2.3M10.4 25h3.2M50.4 25h3.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </span>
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
            {'Beshoy'.split('').map((letter, index) => (
              <span className="hero-letter" key={`a-${index}`} style={{ ['--i' as string]: index }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="hero-line">
            {'Shalaby'.split('').map((letter, index) => (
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

        <p className="hero-statement">
          Content marketer. I write the strategy, then make the content that carries it.
        </p>

        <p className="hero-lede">
          3.5 years in Egypt and the Gulf, 25+ brands, from the first idea to the exported file.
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
          {stats.map((stat) => (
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
