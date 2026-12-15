import { certifications } from '../content/site';
import { Reveal, SplitText } from '../lib/motion';
import { DiagonalArrow } from './Marks';

export function Certifications() {
  return (
    <section className="band band--sand" id="certifications" aria-labelledby="certs-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">11</span>
            <span className="eyebrow-dash" />
            <span>Certifications</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="certs-title">
            <SplitText text="What I trained in." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">
            Courses and workshops, as they are listed on my LinkedIn. Where LinkedIn keeps a credential, the name
            opens it.
          </p>
        </Reveal>

        <ul className="certs">
          {certifications.map((item, index) => (
            <Reveal as="li" key={`${item.issuer}-${item.name}`} variant="fade" delay={index * 40}>
              <div className={`cert${item.expired ? ' is-expired' : ''}`}>
                <span className="cert-issuer">{item.issuer}</span>
                <span
                  className={`cert-name${item.lang === 'ar' ? ' is-ar' : ''}`}
                  lang={item.lang === 'ar' ? 'ar' : undefined}
                  dir={item.lang === 'ar' ? 'rtl' : undefined}
                >
                  {item.name}
                </span>
                <span className="cert-foot">
                  <span className="cert-date">
                    Issued {item.issued}
                    {item.expired ? ` · ${item.expired}` : ''}
                  </span>
                  {item.url ? (
                    <a className="cert-link" href={item.url} target="_blank" rel="noopener noreferrer">
                      Credential
                      <DiagonalArrow size={12} />
                    </a>
                  ) : (
                    <span className="cert-nolink">No credential link on LinkedIn</span>
                  )}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
