import * as React from 'react';
import { logos } from '../content/site';
import { Reveal, SplitText } from '../lib/motion';

/**
 * Two logo rows moving in opposite directions. They lean into the scroll: fast
 * scrolling skews the rows slightly, then they settle back.
 */
export function Brands() {
  const [skew, setSkew] = React.useState(0);
  const rowA = logos.slice(0, 9);
  const rowB = logos.slice(9);

  React.useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const read = () => {
      const now = window.scrollY;
      const delta = now - last;
      last = now;
      setSkew(Math.max(-4, Math.min(4, delta * 0.12)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="band band--cream" id="brands" aria-labelledby="brands-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">10</span>
            <span className="eyebrow-dash" />
            <span>Brands</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="brands-title">
            <SplitText text="Twenty five and counting." />
          </h2>
        </Reveal>
      </div>

      <div className="marquees" style={{ ['--skew' as string]: `${skew}deg` }}>
        {[rowA, rowB].map((row, rowIndex) => (
          <div className={`marquee${rowIndex === 1 ? ' marquee--reverse' : ''}`} key={`row-${rowIndex}`}>
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div className="marquee-group" key={`copy-${copy}`} aria-hidden={copy === 1 ? true : undefined}>
                  {row.map((logo) => (
                    <span className="logo" key={`${rowIndex}-${copy}-${logo.name}`}>
                      <img src={logo.src} alt={copy === 0 ? logo.name : ''} loading="lazy" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
