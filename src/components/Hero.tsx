import * as React from 'react';
import { contact, cycleWords, stats } from '../content/site';
import { reduced, useCountUp, useMagnetic, useParallax, useScramble } from '../lib/motion';
import { ArrowDown, WhatsAppMark } from './Marks';

/**
 * The hero's backdrop: a field of thought bubbles that drift across the hero, the
 * word "creative" wandering on its own path and one line-drawn bulb that slowly
 * warms up and dims again. Pure CSS transforms, nothing to script.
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
  { x: '7%', y: '16%', size: 9, tone: 'dot', dur: 14, delay: 9, rise: 110, sway: 52 },
  { x: '17%', y: '31%', size: 22, tone: 'thought', dur: 17, delay: 12, rise: 96, sway: -44 },
  { x: '12%', y: '58%', size: 5, tone: 'dot', dur: 11, delay: 3, rise: 132, sway: 38 },
  { x: '23%', y: '74%', size: 13, tone: 'orange', dur: 15, delay: 7, rise: 104, sway: -58 },
  { x: '31%', y: '13%', size: 7, tone: 'dot', dur: 12, delay: 5, rise: 88, sway: 46 },
  { x: '38%', y: '46%', size: 4, tone: 'dot', dur: 10, delay: 2, rise: 126, sway: -36 },
  { x: '45%', y: '22%', size: 18, tone: 'ring', dur: 18, delay: 14, rise: 112, sway: 64 },
  { x: '52%', y: '63%', size: 8, tone: 'dot', dur: 13, delay: 6, rise: 96, sway: -48 },
  { x: '58%', y: '34%', size: 11, tone: 'fill', dur: 16, delay: 11, rise: 120, sway: 42 },
  { x: '64%', y: '76%', size: 6, tone: 'dot', dur: 12, delay: 4, rise: 84, sway: -40 },
  { x: '71%', y: '17%', size: 24, tone: 'thought', dur: 18, delay: 15, rise: 100, sway: 56 },
  { x: '76%', y: '52%', size: 9, tone: 'orange', dur: 14, delay: 8, rise: 136, sway: -62 },
  { x: '83%', y: '28%', size: 5, tone: 'dot', dur: 11, delay: 1, rise: 92, sway: 44 },
  { x: '88%', y: '68%', size: 15, tone: 'ring', dur: 17, delay: 13, rise: 118, sway: -52 },
  { x: '93%', y: '40%', size: 7, tone: 'dot', dur: 13, delay: 9, rise: 104, sway: 36 },
  { x: '35%', y: '86%', size: 10, tone: 'fill', dur: 15, delay: 10, rise: 128, sway: -46 },
  { x: '67%', y: '90%', size: 5, tone: 'dot', dur: 12, delay: 3, rise: 80, sway: 50 },
  { x: '4%', y: '84%', size: 12, tone: 'orange', dur: 16, delay: 6, rise: 114, sway: -42 },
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
    const target = document.getElementById('cases');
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
            <span>Content Marketer</span>
          </p>
          <p className="hero-where">Cairo · Egypt, US &amp; KSA</p>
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
          I develop the strategy, then create the content that brings it to life.
        </p>

        <p className="hero-lede">
          4 years of experience across Egypt, the US and Saudi Arabia, working with 25+ brands from the first idea to final execution.
        </p>

        <div className="hero-actions">
          <a className="btn btn--accent" href="#cases" onClick={scrollToWork} ref={primary}>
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
