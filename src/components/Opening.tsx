import * as React from 'react';
import { reduced, useScrollLock } from '../lib/motion';
import { Noise } from './Noise';

type Phase = 'power' | 'static' | 'ident' | 'off' | 'done';

/** Absolute marks from mount, in milliseconds. */
const TIMELINE: ReadonlyArray<{ at: number; phase: Phase }> = [
  { at: 0, phase: 'power' },
  { at: 1120, phase: 'static' },
  { at: 2329, phase: 'ident' },
  { at: 4068, phase: 'off' },
  { at: 5100, phase: 'done' },
];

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

  // One clock for the whole ident. The marks are absolute times from mount, so a
  // slow frame can only delay a phase by that frame, never add to the ones after
  // it: the set is always done in 5.1s. Every mark and every animation in
  // scene.css is the 3.46s original multiplied by --op-scale (1.474), so the
  // phases keep their proportions: 1120 is the crt-open animation, 2329 lands
  // after the static, 4068 starts the collapse, and 5100 lets the crt-off and its
  // fade finish before the overlay unmounts.
  React.useEffect(() => {
    if (phase === 'done') return;
    const start = performance.now();
    let frame = 0;
    let current: Phase = 'power';

    const tick = () => {
      const elapsed = performance.now() - start;
      let next: Phase = 'done';
      for (const step of TIMELINE) if (elapsed >= step.at) next = step.phase;
      if (next !== current) {
        current = next;
        setPhase(next);
      }
      if (next !== 'done') frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    // A frame loop pauses in a background tab, so the final unlock also has a timer.
    const guard = window.setTimeout(() => setPhase('done'), TIMELINE[TIMELINE.length - 1].at + 80);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(guard);
    };
  }, [phase === 'done']);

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
