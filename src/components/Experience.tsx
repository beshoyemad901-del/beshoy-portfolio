import * as React from 'react';
import { experience } from '../content/site';
import { Reveal, SplitText } from '../lib/motion';

/**
 * The drawn timeline: a rule that fills from the top as the section crosses the
 * viewport, with a live dot on the current role.
 */
export function Experience() {
  const track = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const node = track.current;
    if (!node) return;
    let raf = 0;
    const read = () => {
      const box = node.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.25;
      const raw = (start - box.top) / Math.max(1, box.height + start - end);
      const value = Math.min(1, Math.max(0, raw));
      node.style.setProperty('--fill', String(value));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="band band--navy" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">09</span>
            <span className="eyebrow-dash" />
            <span>Experience</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="experience-title">
            <SplitText text="Where the work happened." />
          </h2>
        </Reveal>

        <div className="timeline" ref={track}>
          <span className="timeline-line" aria-hidden="true">
            <span className="timeline-fill" />
          </span>

          {experience.map((job, index) => (
            <Reveal key={job.role + job.place} delay={index * 90}>
              <article className="timeline-item">
                <span className={`timeline-dot${job.now ? ' is-now' : ''}`} aria-hidden="true" />
                <div className="timeline-body">
                  <p className="timeline-when">{job.when}</p>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-place">{job.place}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
