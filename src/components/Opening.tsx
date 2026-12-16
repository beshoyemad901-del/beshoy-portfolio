import * as React from 'react';
import { reduced, useScrollLock } from '../lib/motion';
import { Noise } from './Noise';

type Phase = 'power' | 'static' | 'ident' | 'off' | 'done';

/**
 * The ident: an old set powering on. A line snaps open into a picture, the tube
 * throws static and rolls, then his name and title settle on the screen and the
 * picture collapses back to a dot. Skipped for reduced motion, and skippable by
 * a click, a tap or any key.
 */
export function Opening() {
  const [phase, setPhase] = React.useState<Phase>(() => (reduced() ? 'done' : 'power'));

  useScrollLock(phase !== 'done');

  // The hero waits for the set to finish before its name comes up, letter by letter.
  React.useEffect(() => {
    if (phase === 'done') document.documentElement.classList.add('is-ready');
  }, [phase]);

  React.useEffect(() => {
    if (phase === 'done') return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    if (phase === 'power') later(() => setPhase('static'), 760);
    if (phase === 'static') later(() => setPhase('ident'), 1580);
    if (phase === 'ident') later(() => setPhase('off'), 2760);
    if (phase === 'off') later(() => setPhase('done'), 3220);

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase]);

  React.useEffect(() => {
    if (phase === 'done') return;
    const skip = () => setPhase('done');
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('wheel', skip, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div className={`opening opening--${phase}`} role="presentation">
      <div className="opening-screen">
        <Noise className="opening-noise" fps={26} />
        <span className="opening-roll" aria-hidden="true" />
        <span className="opening-scan" aria-hidden="true" />

        <div className="opening-ident">
          <p className="opening-osd">
            <span>CH 01</span>
            <span className="opening-live">
              <i aria-hidden="true" />
              On air
            </span>
          </p>
          <p className="opening-name" aria-hidden="true">
            {'BESHOY'.split('').map((letter, index) => (
              <span key={`o-${index}`} style={{ ['--i' as string]: index }}>
                {letter}
              </span>
            ))}
            <span className="opening-gap" />
            {'SHALABY'.split('').map((letter, index) => (
              <span key={`s-${index}`} style={{ ['--i' as string]: index + 7 }}>
                {letter}
              </span>
            ))}
          </p>
          <p className="opening-role">Senior Content Creator</p>
          <p className="opening-where">Cairo · Egypt &amp; KSA</p>
        </div>

        <p className="opening-standby">Please stand by</p>
        <span className="opening-off" aria-hidden="true" />
      </div>
      <p className="opening-hint">Tap to skip</p>
    </div>
  );
}
