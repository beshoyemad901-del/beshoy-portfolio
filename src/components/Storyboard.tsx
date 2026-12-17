import * as React from 'react';
import type { Storyboard as StoryboardData } from '../content/site';
import { reduced } from '../lib/motion';
import { PlayMark } from './Marks';

const HOLD = 2800;

/**
 * Inside a case study: the boards a film was made from, stepped frame for
 * frame against the matching moment in the finished film. Both sides advance
 * together, so the resemblance is the thing you read rather than two unrelated
 * pictures. The After side plays the film itself in place.
 */
export function Storyboard({ data }: { data: StoryboardData }) {
  const pairs = data.pairs;
  const [state, setState] = React.useState({ step: 0, prev: 0 });
  const [paused, setPaused] = React.useState(false);
  const [live, setLive] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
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
    if (!live || paused || playing || reduced()) return;
    const id = window.setInterval(() => {
      setState((current) => ({ step: (current.step + 1) % pairs.length, prev: current.step }));
    }, HOLD);
    return () => window.clearInterval(id);
  }, [live, paused, playing, pairs.length]);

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
          <h3 className="ba-title">Before &amp; After</h3>
          <p className="ba-body">{data.body}</p>
        </div>
        <div className="ba-mark">
          <img className="ba-logo" src={data.logo} alt="" />
          <p className="ba-meta">{data.meta}</p>
        </div>
      </div>

      <div className="ba-pair">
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
          <span className="ba-tag ba-tag--after">After</span>

          {playing ? (
            <>
              <video
                className="ba-film"
                src={data.film}
                poster={frame.film}
                controls
                autoPlay
                playsInline
                onEnded={() => setPlaying(false)}
              />
              <button type="button" className="ba-frames" onClick={() => setPlaying(false)}>
                Frames
              </button>
            </>
          ) : (
            <button
              type="button"
              className="ba-shot-wrap"
              onClick={() => setPlaying(true)}
              aria-label="Play the film"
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
              <span className="ba-play">
                <PlayMark size={13} />
                <span>Play the film</span>
              </span>
              <span className="ba-bar" aria-hidden="true">
                <i style={progress} />
              </span>
            </button>
          )}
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
