import * as React from 'react';
import { videos, type Video } from '../content/site';
import { Reveal, SplitText, useEscape, useScrollLock } from '../lib/motion';
import { CloseMark, PlayMark } from './Marks';

function VideoCard({ item, onOpen }: { item: Video; onOpen: () => void }) {
  const [hover, setHover] = React.useState(false);

  return (
    <button
      type="button"
      className={`video${item.wide ? ' is-wide' : ''}`}
      onClick={onOpen}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`Play ${item.label}`}
      data-cursor="Play"
    >
      <span className="video-cover">
        <img src={item.cover} alt="" loading="lazy" />
        {hover && (
          <video className="video-preview" src={item.clip} poster={item.cover} muted loop autoPlay playsInline />
        )}
        <span className="video-play" aria-hidden="true">
          <PlayMark />
        </span>
      </span>
      <span className="video-meta">
        <span className="video-title">{item.label}</span>
        {item.kind !== item.label && <span className="video-kind">{item.kind}</span>}
      </span>
    </button>
  );
}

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

export function Videos() {
  const [active, setActive] = React.useState<Video | null>(null);

  return (
    <section className="band band--cream" id="videos" aria-labelledby="videos-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">08</span>
            <span className="eyebrow-dash" />
            <span>Videos</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="videos-title">
            <SplitText text="Reels and cuts." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">
            All {videos.length} play here, full length. Hover a card for a silent preview, then open it to watch
            the whole cut.
          </p>
        </Reveal>

        <div className="videos">
          {videos.map((item, index) => (
            <Reveal key={item.id} delay={index * 45} className={item.wide ? 'videos-wide' : ''}>
              <VideoCard item={item} onOpen={() => setActive(item)} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && <VideoSheet item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
