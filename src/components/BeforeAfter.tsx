import * as React from 'react';
import { storyboard } from '../content/site';
import { reduced } from '../lib/motion';
import { PlayMark } from './Marks';

const HOLD = 2800;

/**
 * The SADDLE storyboard against the film it became: the drawn frame on the
 * left, the matching moment from the finished reel on the right. Both sides
 * advance together, so the resemblance is the thing you read rather than two
 * unrelated pictures.
 */
export function BeforeAfter({ onPlay }: { onPlay: () => void }) {
  const pairs = storyboard.pairs;
  const [state, setState] = React.useState({ step: 0, prev: 0 });
  const [paused, setPaused] = React.useState(false);
  const [live, setLive] = React.useState(false);
  const root = React.useRef<HTMLDivElement | null>(null);

  const go = React.useCallback(
    (next: number) => {
      setState((current) => {
        const target = (next + pairs.length) % pairs.length;
        return target === current.step ? current : { step: target, prev: current.step };
      });
    },
    [pairs.length],
  );

  // Only step while the block is on screen.
  React.useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver((entries) => setLive(entries[0]?.isIntersecting ?? false), {
      threshold: 0.3,
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!live || paused || reduced()) return;
    const id = window.setInterval(() => {
      setState((current) => ({ step: (current.step + 1) % pairs.length, prev: current.step }));
    }, HOLD);
    return () => window.clearInterval(id);
  }, [live, paused, pairs.length]);

  // Fetch the next pair before it is needed, so the step never lands blank.
  React.useEffect(() => {
    const next = pairs[(state.step + 1) % pairs.length];
    [next.frame, next.film].forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, [state.step, pairs]);

  const progress = { transform: `scaleX(${(state.step + 1) / pairs.length})` };
  const frame = pairs[state.step];
  const under = pairs[state.prev];

  return (
    <div
      className="ba"
      ref={root}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="ba-head">
        <div className="ba-head-main">
          <h3 className="ba-title" id="ba-title">
            Before &amp; After
          </h3>
          <p className="ba-body">{storyboard.body}</p>
        </div>
        <div className="ba-mark">
          <img className="ba-logo" src={storyboard.logo} alt="SADDLE" />
          <p className="ba-meta">{storyboard.meta}</p>
        </div>
      </div>

      <div className="ba-pair" aria-labelledby="ba-title">
        <div className="ba-panel ba-panel--before">
          <button
            type="button"
            className="ba-shot-wrap"
            onClick={() => go(state.step + 1)}
            aria-label="Next storyboard frame"
            data-cursor="Next"
          >
            {state.prev !== state.step && (
              <img className="ba-shot ba-shot--under" src={under.frame} alt="" aria-hidden="true" />
            )}
            <img
              key={`b${state.step}`}
              className="ba-shot"
              src={frame.frame}
              alt={`Storyboard frame, ${frame.title}`}
            />
            <span className="ba-tag">Before</span>
            <span className="ba-bar" aria-hidden="true">
              <i style={progress} />
            </span>
          </button>
        </div>

        <div className="ba-panel ba-panel--after">
          <button
            type="button"
            className="ba-shot-wrap"
            onClick={onPlay}
            aria-label="Play the SADDLE film"
            data-cursor="Play"
          >
            {state.prev !== state.step && (
              <img className="ba-shot ba-shot--under" src={under.film} alt="" aria-hidden="true" />
            )}
            <img
              key={`a${state.step}`}
              className="ba-shot"
              src={frame.film}
              alt={`The film, ${frame.title}`}
            />
            <span className="ba-tag ba-tag--after">After</span>
            <span className="ba-play">
              <PlayMark size={13} />
              <span>Play the film</span>
            </span>
            <span className="ba-bar" aria-hidden="true">
              <i style={progress} />
            </span>
          </button>
        </div>
      </div>

      <div className="ba-steps" role="tablist" aria-label="Storyboard frames">
        {pairs.map((pair, index) => (
          <button
            key={pair.frame}
            type="button"
            role="tab"
            aria-selected={index === state.step}
            aria-label={pair.title}
            className={`ba-step${index === state.step ? ' is-on' : ''}`}
            onClick={() => go(index)}
          />
        ))}
      </div>
    </div>
  );
}
