import * as React from 'react';
import { calendarPreview, hooks, type Hook } from '../content/site';
import { Reveal, SplitText, reduced, useReveal } from '../lib/motion';

/**
 * The week grid, filling itself in: the chips land one at a time in reading
 * order, Sunday across to Saturday and down each row, each settling into its own
 * cell with a short drop and a beat of accent colour. When the week is complete
 * it holds, empties, and fills again while the grid is on screen. No chip ever
 * changes cell, so the finished week is exactly the one drawn in the content
 * file. With reduced motion the full week simply sits there.
 */
const LAND_MS = 320;
const LAND_STEP_MS = 105;
const GLOW_MS = 420;
const HOLD_MS = 1500;
const EMPTY_MS = 180;
const REST_MS = 140;

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

function CalendarWeek() {
  const gridRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reduced()) return;

    // Reading order: every filled cell, row by row, left to right across the days.
    const columns = Array.from(grid.querySelectorAll<HTMLElement>('.calendar-col'));
    const cells = columns.map((column) => Array.from(column.querySelectorAll<HTMLElement>('.calendar-slot')));
    const rows = cells.reduce((most, column) => Math.max(most, column.length), 0);
    const chips: HTMLElement[] = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cells.length; col += 1) {
        const chip = cells[col][row];
        if (chip?.classList.contains('is-filled')) chips.push(chip);
      }
    }
    if (!chips.length) return;

    const rest = chips.map((chip) => getComputedStyle(chip).opacity);
    let running = true;
    let onScreen = false;
    const live = new Set<Animation>();

    const clear = () => {
      live.forEach((animation) => animation.cancel());
      live.clear();
      chips.forEach((chip) => {
        chip.classList.remove('is-pending', 'is-lit');
      });
    };

    const track = (animation: Animation) => {
      live.add(animation);
      animation.finished.catch(() => {}).then(() => live.delete(animation));
    };

    const runCycle = async () => {
      chips.forEach((chip) => chip.classList.add('is-pending'));

      chips.forEach((chip, index) => {
        const landing = chip.animate(
          [
            { opacity: 0, transform: 'translateY(-10px) scale(0.97)' },
            { opacity: rest[index], transform: 'translateY(0) scale(1)' },
          ],
          { duration: LAND_MS, delay: index * LAND_STEP_MS, easing: 'cubic-bezier(.22,.9,.32,1)', fill: 'backwards' },
        );
        track(landing);
        landing.finished.catch(() => {}).then(() => chip.classList.remove('is-pending'));

        window.setTimeout(() => {
          if (!running) return;
          chip.classList.add('is-lit');
          window.setTimeout(() => chip.classList.remove('is-lit'), GLOW_MS);
        }, index * LAND_STEP_MS + LAND_MS * 0.55);
      });

      await sleep((chips.length - 1) * LAND_STEP_MS + LAND_MS + GLOW_MS);
      if (!running) return;

      await sleep(HOLD_MS);
      if (!running) return;

      const emptying = chips.map((chip, index) =>
        chip.animate([{ opacity: rest[index] }, { opacity: 0 }], {
          duration: EMPTY_MS,
          easing: 'ease-in',
          fill: 'forwards',
        }),
      );
      emptying.forEach(track);
      await sleep(EMPTY_MS);
      if (!running) return;
      chips.forEach((chip) => chip.classList.add('is-pending'));
      emptying.forEach((animation) => animation.cancel());
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting);
        if (!onScreen) clear();
      },
      { threshold: 0.2 },
    );
    observer.observe(grid);

    const loop = async () => {
      while (running) {
        if (!onScreen) {
          await sleep(220);
          continue;
        }
        await runCycle();
        if (!running) break;
        await sleep(REST_MS);
      }
    };
    void loop();

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onStill = () => {
      if (!still.matches) return;
      running = false;
      clear();
    };
    still.addEventListener('change', onStill);

    return () => {
      running = false;
      observer.disconnect();
      still.removeEventListener('change', onStill);
      clear();
    };
  }, []);

  return (
    <div
      className="calendar-grid"
      ref={gridRef}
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
  );
}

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
            <CalendarWeek />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
