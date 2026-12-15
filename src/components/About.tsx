import * as React from 'react';
import { aboutParagraphs, facts, positioning } from '../content/site';
import { Reveal, SplitText } from '../lib/motion';

export function About() {
  return (
    <section className="band band--cream" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about-main">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-num">02</span>
              <span className="eyebrow-dash" />
              <span>About</span>
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="h2" id="about-title">
              <SplitText text="The message comes first." />
            </h2>
          </Reveal>

          <Reveal delay={110}>
            <p className="manifesto">{positioning}</p>
          </Reveal>

          {aboutParagraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 20)} delay={160 + index * 70}>
              <p className="body">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <aside className="about-side">
          <Reveal variant="fade">
            <p className="side-label">At a glance</p>
          </Reveal>
          <dl className="facts">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} variant="fade" delay={80 + index * 60}>
                <div className="fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
