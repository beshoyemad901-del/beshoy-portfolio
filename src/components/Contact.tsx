import * as React from 'react';
import { contact } from '../content/site';
import { Reveal, SplitText, useMagnetic } from '../lib/motion';
import { LinkedInMark, MailMark, WhatsAppMark } from './Marks';

function CopyEmail() {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label="Copy the email address">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function Contact() {
  const magnet = useMagnetic<HTMLAnchorElement>(0.3, 12);

  return (
    <section className="band band--navy contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">12</span>
            <span className="eyebrow-dash" />
            <span>Contact</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="contact-title" id="contact-title">
            <SplitText text="Let's talk." />
          </h2>
        </Reveal>

        <Reveal delay={110}>
          <p className="contact-line">Send me your brief. I'll send back the angle.</p>
        </Reveal>

        <Reveal delay={150}>
          <a
            className="big-btn"
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            ref={magnet}
            data-cursor="WhatsApp"
          >
            <span className="big-btn-ring" aria-hidden="true" />
            <span className="big-btn-text">
              WhatsApp me
              <span className="big-btn-sub">{contact.whatsappLabel}</span>
            </span>
            <WhatsAppMark size={26} />
          </a>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={170}>
            <a
              className="contact-item"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LinkedIn"
            >
              <span className="contact-icon">
                <LinkedInMark />
              </span>
              <span className="contact-text">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">Beshoy Shalaby</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={210}>
            <div className="contact-item">
              <span className="contact-icon">
                <MailMark />
              </span>
              <span className="contact-text">
                <span className="contact-label">Email</span>
                <a className="contact-value" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </span>
              <span className="contact-copy">
                <CopyEmail />
              </span>
            </div>
          </Reveal>
        </div>

        <p className="contact-note">Open to a new role, or to working together. Cairo time, replies the same day.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>
          {contact.name} · {contact.title}
        </span>
        <span>{contact.where}</span>
        <span>Updated December 2026</span>
      </div>
    </footer>
  );
}
