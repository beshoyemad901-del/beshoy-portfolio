import * as React from 'react';
import { designs } from '../content/designs';
import { method, type MethodStep } from '../content/site';
import { Reveal, SplitText } from '../lib/motion';

/** The little mock-up inside each card: a brief, a voice sheet, a calendar, a post. */
function MethodVisual({ kind }: { kind: MethodStep['visual'] }) {
  if (kind === 'brief') {
    return (
      <div className="mv mv--brief">
        <div className="note">
          <span className="note-line" style={{ width: '72%' }} />
          <span className="note-line" style={{ width: '88%' }} />
          <span className="note-line" style={{ width: '54%' }} />
          <span className="note-line note-line--accent" style={{ width: '64%' }} />
        </div>
        <span className="note-tag">brief_v3_FINAL.docx</span>
      </div>
    );
  }

  if (kind === 'voice') {
    return (
      <div className="mv mv--voice">
        <p className="voice-ok">Plain. Warm. Never clever for its own sake.</p>
        <p className="voice-no">Synergistic 360 solutions</p>
        <p className="voice-ok">Your order arrives Tuesday.</p>
      </div>
    );
  }

  if (kind === 'calendar') {
    return (
      <div className="mv mv--calendar">
        {Array.from({ length: 21 }).map((_, cell) => (
          <span
            key={cell}
            className={`cal-cell${cell % 3 === 1 ? ' is-story' : ''}`}
            style={{ ['--i' as string]: cell }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mv mv--post">
      <div className="mini-phone">
        <img src={designs[0].src} alt="" />
      </div>
      <div className="mini-caption">
        <span className="mini-dot" />
        <span className="note-line" style={{ width: '72%' }} />
        <span className="note-line" style={{ width: '46%' }} />
      </div>
    </div>
  );
}

export function Method() {
  // Bumping `run` remounts the grid, so the four cards reveal again in order.
  const [run, setRun] = React.useState(0);

  return (
    <section className="band band--navy" id="method" aria-labelledby="method-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">03</span>
            <span className="eyebrow-dash" />
            <span>How I think</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="method-title">
            <SplitText text="Brief → Strategy → Voice → Calendar → Post." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede method-sub">Five steps. One clear process.</p>
          <p className="body method-intro">
            Start by understanding the brief. Build the strategy around it. Define the brand's voice, plan the
            content, then bring it to life.
          </p>
          <p className="method-close">Skip a step, and content loses its direction.</p>
        </Reveal>

        <div className="method" key={run}>
          {method.map((item, index) => (
            <Reveal key={item.step} delay={index * 80} className="method-cell">
              <article className="method-card">
                <header className="method-head">
                  <span className="method-step">{item.step}</span>
                  <span className="method-index">{String(index + 1).padStart(2, '0')}</span>
                </header>
                <MethodVisual kind={item.visual} />
                <h3 className="method-title">{item.title}</h3>
                <p className="method-body">{item.body}</p>
                <p className="method-note">{item.note}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="method-foot">
          <button type="button" className="link-btn" onClick={() => setRun((value) => value + 1)}>
            Play the sequence again
          </button>
        </div>
      </div>
    </section>
  );
}
