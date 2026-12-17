import * as React from 'react';
import { videos, type Video } from '../content/site';
import { Reveal, SplitText, useEscape, useScrollLock } from '../lib/motion';
import { BeforeAfter } from './BeforeAfter';
import { CloseMark, PlayMark, PowerMark } from './Marks';
import { Noise } from './Noise';

function VideoSheet({ item, onClose }: { item: Video; onClose: () => void }) {
  useScrollLock(true);
  useEscape(onClose);

  return (
    <div className="overlay overlay--video" role="dialog" aria-modal="true" aria-label={item.label}>
      <button type="button" className="overlay-scrim" onClick={onClose} aria-label="Close video" />
      <div className="video-shell">
        <button type="button" className="close-btn close-btn--video" onClick={onClose} aria-label="Close video">
          <CloseMark />
        </button>
        <video className="video-player" src={item.clip} poster={item.cover} controls autoPlay playsInline />
        <p className="video-label">{item.label}</p>
      </div>
    </div>
  );
}

/**
 * The reels, on an old set. The dial down the side is the channel strip: pick a
 * channel and the screen bursts into static, then plays that reel inside the box.
 * The knobs on the deck work the set: power plays and pauses, the second knob
 * brings the sound up, and the button under the screen opens the full cut.
 */
export function Videos() {
  const [channel, setChannel] = React.useState(0);
  const [switching, setSwitching] = React.useState(false);
  const [sound, setSound] = React.useState(false);
  const [playing, setPlaying] = React.useState(true);
  const [sheet, setSheet] = React.useState<Video | null>(null);
  const screen = React.useRef<HTMLVideoElement | null>(null);
  const timer = React.useRef(0);

  const active = videos[channel];

  const tune = (next: number) => {
    if (next === channel) return;
    window.clearTimeout(timer.current);
    setSwitching(true);
    setChannel(next);
    setPlaying(true);
    timer.current = window.setTimeout(() => setSwitching(false), 340);
  };

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  React.useEffect(() => {
    const node = screen.current;
    if (!node) return;
    const started = node.play();
    if (started && typeof started.catch === 'function') started.catch(() => setPlaying(false));
  }, [channel]);

  const toggle = () => {
    const node = screen.current;
    if (!node) return;
    if (node.paused) {
      void node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      node.pause();
      setPlaying(false);
    }
  };

  const step = (direction: 1 | -1) => {
    const next = (channel + direction + videos.length) % videos.length;
    tune(next);
  };

  return (
    <section className="band band--cream" id="videos" aria-labelledby="videos-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">08</span>
            <span className="eyebrow-dash" />
            <span>Reels</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="videos-title">
            <SplitText text="Reels, on air." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">
            Ten cuts on one old set. Turn the dial: the picture goes to static, the next channel comes up, and the
            reel plays inside the box.
          </p>
        </Reveal>

        <Reveal delay={130}>
          <BeforeAfter onPlay={() => setSheet(videos[0])} />
        </Reveal>

        <Reveal delay={140}>
          <div className="tv-rig">
            <div className="tv">
              <div className="tv-set">
                <div className="tv-screen">
                  <img className="tv-fill" src={active.cover} alt="" aria-hidden="true" />
                  <video
                    key={active.id}
                    ref={screen}
                    className="tv-video"
                    src={active.clip}
                    poster={active.cover}
                    muted={!sound}
                    loop
                    playsInline
                    autoPlay
                    onClick={toggle}
                    data-cursor={playing ? 'Pause' : 'Play'}
                  />

                  <span className="tv-scan" aria-hidden="true" />
                  <span className="tv-roll" aria-hidden="true" />
                  <span className="tv-glare" aria-hidden="true" />
                  <span className="tv-scrim" aria-hidden="true" />

                  <div className="tv-osd" aria-hidden="true">
                    <span>CH {String(channel + 1).padStart(2, '0')}</span>
                    <span className="tv-onair">
                      <i />
                      On air
                    </span>
                  </div>

                  <p className="tv-caption">
                    {active.label}
                    <span>{active.kind}</span>
                  </p>

                  <div className={`tv-static${switching ? ' is-on' : ''}`} aria-hidden="true">
                    <Noise fps={26} />
                  </div>
                </div>

                <div className="tv-deck">
                  <span className="tv-brand">BESHOY-VISION</span>
                  <span className="tv-grille" aria-hidden="true" />
                  <button
                    type="button"
                    className={`tv-knob${playing ? ' is-on' : ''}`}
                    onClick={toggle}
                    aria-label={playing ? 'Pause the reel' : 'Play the reel'}
                    data-cursor={playing ? 'Pause' : 'Play'}
                  >
                    <PowerMark />
                  </button>
                  <button
                    type="button"
                    className={`tv-knob tv-knob--sound${sound ? ' is-on' : ''}`}
                    onClick={() => setSound((value) => !value)}
                    aria-label={sound ? 'Mute the reel' : 'Turn the sound on'}
                    data-cursor={sound ? 'Mute' : 'Sound'}
                  >
                    <span className="tv-knob-mark" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="tv-full"
                    onClick={() => setSheet(active)}
                    data-cursor="Full"
                  >
                    <PlayMark size={13} />
                    Full screen
                  </button>
                </div>
              </div>
            </div>

            <div className="tv-side">
              <p className="tv-side-label">Channel strip</p>
              <div className="tv-dial" role="tablist" aria-label="Reels">
                {videos.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={index === channel}
                    className={`tv-ch${index === channel ? ' is-on' : ''}`}
                    onClick={() => tune(index)}
                  >
                    <span className="tv-ch-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="tv-ch-label">{item.label}</span>
                    <span className="tv-ch-dot" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="tv-step">
                <button type="button" onClick={() => step(-1)} aria-label="Previous channel">
                  CH −
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next channel">
                  CH +
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {sheet && <VideoSheet item={sheet} onClose={() => setSheet(null)} />}
    </section>
  );
}
