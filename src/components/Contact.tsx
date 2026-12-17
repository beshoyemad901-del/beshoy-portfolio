import * as React from 'react';
import { contact } from '../content/site';
import { Reveal, SplitText, useMagnetic } from '../lib/motion';
import { ArrowDown, LinkedInMark, MailMark, PhoneMark, WhatsAppMark } from './Marks';

type ChannelKey = 'email' | 'linkedin' | 'phone';

type Channel = {
  key: ChannelKey;
  label: string;
  value: string;
  href: string;
  action: string;
  copy: string;
  note: string;
  external?: boolean;
  extra?: { label: string; href: string };
};

const CHANNELS: Channel[] = [
  {
    key: 'email',
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    action: 'Write to me',
    copy: contact.email,
    note: 'Briefs, decks, a role: this is the inbox that gets read.',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'Beshoy Shalaby',
    href: contact.linkedin,
    action: 'Open profile',
    copy: contact.linkedin,
    note: 'The work log, and the place to message me first.',
    external: true,
  },
  {
    key: 'phone',
    label: 'Phone',
    value: contact.whatsappLabel,
    href: 'tel:+201200820906',
    action: 'Call me',
    copy: '+201200820906',
    note: 'Cairo time. WhatsApp is the fastest of the three.',
    extra: { label: 'WhatsApp', href: contact.whatsapp },
  },
];

const MARKS: Record<ChannelKey, React.ReactNode> = {
  email: <MailMark size={22} />,
  linkedin: <LinkedInMark size={22} />,
  phone: <PhoneMark size={22} />,
};

function ChannelCard({ channel }: { channel: Channel }) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(channel.copy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const link = channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <div className="channel-card" id="contact-card" role="group" aria-label={channel.label}>
      <span className="channel-card-label">{channel.label}</span>
      <a className="channel-card-value" href={channel.href} {...link}>
        {channel.value}
      </a>
      <p className="channel-card-note">{channel.note}</p>
      <div className="channel-card-actions">
        <button type="button" className="copy-btn" onClick={copy} aria-label={`Copy the ${channel.label}`}>
          {copied ? 'Copied' : 'Copy'}
        </button>
        <a className="channel-go" href={channel.href} {...link}>
          {channel.action}
        </a>
        {channel.extra && (
          <a className="channel-go channel-go--quiet" href={channel.extra.href} target="_blank" rel="noopener noreferrer">
            {channel.extra.label}
          </a>
        )}
      </div>
    </div>
  );
}

export function Contact() {
  const magnet = useMagnetic<HTMLAnchorElement>(0.3, 12);
  const [open, setOpen] = React.useState<ChannelKey | null>(null);
  const current = CHANNELS.find((channel) => channel.key === open) ?? null;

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

        <Reveal delay={165}>
          <div className="contact-direct">
            <a className="direct-mail" href={`mailto:${contact.email}`} data-cursor="Email">
              <MailMark size={15} />
              {contact.email}
            </a>
            <a
              className="cv-btn"
              href={contact.cv}
              download="Beshoy-Shalaby-CV.pdf"
              type="application/pdf"
              data-cursor="Download"
            >
              <ArrowDown size={14} />
              Download CV
              <span className="cv-btn-meta">PDF</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="channels">
            {CHANNELS.map((channel) => (
              <div className={`channel${open === channel.key ? ' is-open' : ''}`} key={channel.key}>
                <button
                  type="button"
                  className="channel-icon"
                  onClick={() => setOpen((value) => (value === channel.key ? null : channel.key))}
                  aria-expanded={open === channel.key}
                  aria-controls="contact-card"
                  aria-label={`${channel.label}: ${channel.value}`}
                  data-cursor={open === channel.key ? 'Close' : channel.label}
                >
                  {MARKS[channel.key]}
                  <span className="channel-ring" aria-hidden="true" />
                </button>
                <span className="channel-name">{channel.label}</span>
              </div>
            ))}
          </div>

          {current && <ChannelCard key={current.key} channel={current} />}
        </Reveal>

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
