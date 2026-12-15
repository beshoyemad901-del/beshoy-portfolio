import * as React from 'react';
import { contact, sections } from '../content/site';
import { useScrollProgress, useSectionSpy } from '../lib/motion';
import { WhatsAppMark } from './Marks';

const IDS = sections.map((section) => section.id);

/**
 * Fixed bar: monogram, section links, a WhatsApp button, and a progress line that
 * fills as the page is read. It only appears once the hero has been scrolled past.
 */
export function Nav() {
  const progress = useScrollProgress();
  const active = useSectionSpy(IDS);
  const [stuck, setStuck] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${stuck ? ' is-stuck' : ''}`}>
      <span className="nav-progress" aria-hidden="true">
        <span className="nav-progress-bar" style={{ transform: `scaleX(${progress})` }} />
      </span>
      <div className="nav-inner">
        <a className="nav-mark" href="#top" aria-label="Back to the top">
          <span className="nav-monogram">BS</span>
          <span className="nav-name">
            Beshoy Shalaby
            <span className="nav-role">Content creator</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {sections
            .filter((section) => ['about', 'services', 'work', 'videos', 'contact'].includes(section.id))
            .map((section) => (
              <a
                key={section.id}
                className={`nav-link${active === section.id ? ' is-active' : ''}`}
                href={`#${section.id}`}
              >
                <span className="nav-link-num">{section.num}</span>
                {section.label}
              </a>
            ))}
        </nav>

        <a className="nav-cta" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppMark size={16} />
          WhatsApp
        </a>
      </div>
    </header>
  );
}
