import * as React from 'react';
import { calendarPreview, hooks, type Hook } from '../content/site';
import { Reveal, SplitText, reduced, useReveal } from '../lib/motion';

/** Types a line out character by character. `token` restarts it from the first letter. */
function Typewriter({ text, token }: { text: string; token: number }) {
  const [shown, setShown] = React.useState(text);

  React.useEffect(() => {
    if (!token) return;
    if (reduced()) {
      setShown(text);
      return;
    }
    setShown('');
    let index = 0;
    let timer = 0;
    const step = () => {
      index += 1;
      setShown(text.slice(0, index));
      if (index < text.length) timer = window.setTimeout(step, 34);
    };
    timer = window.setTimeout(step, 200);
    return () => window.clearTimeout(timer);
  }, [text, token]);

  return (
    <span className="type">
      {shown}
      <span className="type-caret" aria-hidden="true" />
    </span>
  );
}

function HookCard({ hook, index }: { hook: Hook; index: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [flipped, setFlipped] = React.useState(false);
  const [token, setToken] = React.useState(0);
  const isArabic = hook.lang === 'ar';

  React.useEffect(() => {
    if (shown) setToken(1);
  }, [shown]);

  return (
    <div
      ref={ref}
      className={`hook${shown ? ' is-in' : ''}${flipped ? ' is-flipped' : ''}`}
      style={{ ['--i' as string]: index }}
    >
      <div className="hook-inner">
        <div className="hook-face hook-front">
          <p className="hook-meta">
            <span className={`lang lang--${hook.lang}`}>{isArabic ? 'AR' : 'EN'}</span>
            {hook.meta}
          </p>
          <p className="hook-line" dir={isArabic ? 'rtl' : 'ltr'} lang={isArabic ? 'ar' : 'en'}>
            <Typewriter text={hook.line} token={token} />
          </p>
          {hook.campaign && <p className="hook-campaign">{hook.campaign}</p>}
          <button
            type="button"
            className="link-btn hook-toggle"
            onClick={() => setFlipped(true)}
            aria-label={`Show what ${hook.campaign ?? 'this line'} belongs to`}
          >
            Flip the card
          </button>
        </div>

        <div
          className={`hook-face hook-back${hook.src ? ' is-art' : ''}${hook.fit === 'contain' ? ' is-contain' : ''}`}
          style={hook.mount ? { ['--hook-mount' as string]: hook.mount } : undefined}
        >
          {hook.src ? (
            <>
              <span className="hook-art">
                <img src={hook.src} alt={hook.alt} loading="lazy" />
              </span>
              {hook.design && <span className="hook-design">{hook.design}</span>}
            </>
          ) : (
            <div className="hook-type">
              <span className="hook-type-mark" aria-hidden="true" />
              <p
                className={`hook-type-line${isArabic ? ' is-ar' : ''}`}
                lang={isArabic ? 'ar' : 'en'}
                dir={isArabic ? 'rtl' : 'ltr'}
              >
                {hook.line}
              </p>
              <span className="hook-type-foot">
                {hook.campaign ? `${hook.campaign} · ` : ''}
                {hook.meta}
              </span>
            </div>
          )}
          <button type="button" className="hook-back-btn" onClick={() => setFlipped(false)}>
            Back to the line
          </button>
        </div>
      </div>
    </div>
  );
}

export function Hooks() {
  return (
    <section className="band band--cream" id="writing" aria-labelledby="hooks-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">06</span>
            <span className="eyebrow-dash" />
            <span>Writing samples</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="hooks-title">
            <SplitText text="Hook Lab." />
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="lede">
            Eight opening lines in Arabic and English, as I wrote them. Flip a card to see what it belongs to.
          </p>
        </Reveal>

        <div className="hooks">
          {hooks.map((hook, index) => (
            <HookCard key={hook.id} hook={hook} index={index} />
          ))}
        </div>

        <Reveal delay={120}>
          <div className="calendar">
            <div className="calendar-head">
              <p className="side-label">A week of a content calendar</p>
              <p className="calendar-note">
                Structure, not a client calendar. Reels, carousels, stories and posts, planned against what the
                account needs that week.
              </p>
            </div>
            <div
              className="calendar-grid"
              role="img"
              aria-label="A sample week of content: seven days, three slots each, filled with reels, carousels, stories and posts"
            >
              {calendarPreview.map((day) => (
                <div className="calendar-col" key={day.day}>
                  <span className="calendar-day">{day.day}</span>
                  {day.slots.map((slot, slotIndex) => (
                    <span
                      key={`${day.day}-${slotIndex}`}
                      className={`calendar-slot${slot ? ' is-filled' : ''}`}
                      style={{ ['--i' as string]: slotIndex }}
                    >
                      {slot}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
