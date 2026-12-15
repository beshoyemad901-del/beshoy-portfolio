import * as React from 'react';
import { reduced } from '../lib/motion';

/**
 * First-paint curtain. Plays once per session, never on a reduced-motion device,
 * and always clears itself even if the animation is dropped.
 */
export function Intro() {
  const [state, setState] = React.useState<'idle' | 'playing' | 'done'>('idle');

  React.useEffect(() => {
    if (reduced()) {
      setState('done');
      return;
    }
    const seen = sessionStorage.getItem('bs-intro');
    if (seen) {
      setState('done');
      return;
    }
    sessionStorage.setItem('bs-intro', '1');
    setState('playing');
    const timer = window.setTimeout(() => setState('done'), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  if (state === 'done') return null;

  return (
    <div className={`intro${state === 'playing' ? ' is-playing' : ''}`} aria-hidden="true">
      <span className="intro-mark">BS</span>
      <span className="intro-bar">
        <span className="intro-bar-fill" />
      </span>
    </div>
  );
}
