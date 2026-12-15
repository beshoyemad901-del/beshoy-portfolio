# Beshoy Shalaby — portfolio

A single-page portfolio for Beshoy Shalaby, content creator. Built as a real front-end
codebase: React + TypeScript + Vite, plain CSS, and no animation library. Every effect is
written against the browser's own APIs (IntersectionObserver, requestAnimationFrame,
pointer events, CSS keyframes), so there is nothing to learn or keep in step when you edit it.

The content is his: 92 design pieces, 9 videos, 7 writing samples, 4 case studies,
17 brand logos and 8 certifications. The look is his too: deep navy, warm cream,
burnt orange, an editorial serif for headlines.

---

## Run it on your computer

You need Node.js 18 or newer (https://nodejs.org).

```bash
npm install      # once, installs React and Vite
npm run dev      # opens http://localhost:5173 and reloads as you edit
```

To make the production build:

```bash
npm run build    # writes the finished site into dist/
npm run preview  # serves dist/ at http://localhost:4173 so you can check it
```

---

## Put it online (GitHub Pages)

The site is already published from the `gh-pages` branch of this repo, which holds the
built files. To publish a change:

```bash
npm run deploy     # builds, then pushes the built site to the gh-pages branch
```

Wait about a minute and reload the site.

Where it lives:

- Repo: `https://github.com/beshoyemad901-del/beshoy-portfolio`
- Live: `https://beshoyemad901-del.github.io/beshoy-portfolio/`

To use a real domain, open **Settings → Pages → Custom domain** in the repo and point the
domain's DNS at GitHub. Nothing in the code needs to change.

**Netlify or Vercel** also work with no changes: connect the repo, build command
`npm run build`, publish directory `dist`. If you move to one of those, you can delete the
`gh-pages` branch.

**Prefer auto-deploy on every push?** Add a GitHub Actions workflow (`.github/workflows/deploy.yml`)
and set **Settings → Pages → Source** to "GitHub Actions". The `deploy` script above is the
simpler route, and it needs no extra setup.

## Change the content

All copy lives in two files. You should never need to touch a component to change text.

| File | What is in it |
| --- | --- |
| `src/content/designs.ts` | The visuals gallery: one line per design |
| `src/content/site.ts` | Everything else: intro copy, stats, services, case studies, hooks, videos, jobs, logos, certifications, contact details |

**Add a design.** Drop the image into `public/work/` (4:5 works best), then add one line.
Paths in the content files are relative on purpose, so the site works from a subfolder
(`username.github.io/repo-name/`) as well as from a domain root:

```ts
{ src: 'work/d107.jpg', alt: 'What the piece shows', brand: 'Brand', goal: 'Goal', format: 'Post' },
```

The gallery, the phone preview, the lightbox and the piece count all read from that list,
so nothing else changes.

**Change the number of pieces in the headline.** It is not written down anywhere: the
heading and the "pieces of work" stat both count the list, so they stay true on their own.

**Add a video.** Put the file in `public/media/` and its poster in `public/work/`, then add
a line to `videos` in `src/content/site.ts`.

**Change the contact details.** `contact` at the top of `src/content/site.ts`.

---

## Change the look

| File | What is in it |
| --- | --- |
| `src/styles/base.css` | Colours, fonts, type scale, buttons, the hero, the navigation |
| `src/styles/sections.css` | One block per section, in page order |
| `src/styles/media.css` | The gallery, videos, overlays, every breakpoint, reduced motion |

Colours are at the top of `base.css` (`--navy`, `--cream`, `--accent`). Fonts are loaded in
`index.html` (Fraunces for headlines, Inter for text, IBM Plex Sans Arabic for Arabic);
change the `<link>` there and the three font variables in `base.css` to swap them.

Section order is the list in `src/App.tsx`. To drop a section, remove its line; to reorder,
move the line.

---

## The motion, and where it lives

- `src/lib/motion.tsx` — the reusable pieces: reveal on scroll, split-word headings,
  count-up numbers, scrambled word cycling, magnetic buttons, pointer tilt, scroll progress,
  section spy, parallax, scroll lock and Escape handling.
- `src/components/Visuals.tsx` — the gallery. On a wide screen the section is pinned and
  vertical scroll drives the rail sideways; the phone on the left follows whichever piece is
  in the middle. On a phone, and in grid mode, it is an ordinary horizontal scroll. Clicking a
  piece opens it full screen with a FLIP transition from the tile you clicked.
- `src/components/Hero.tsx` — the name builds letter by letter, the collage drifts with the
  scroll, the cycling word scrambles into each new value.
- `src/components/Experience.tsx` — the timeline rule fills as the section crosses the screen.
- `src/components/Brands.tsx` — two logo rows that lean into the scroll speed.
- `media.css` ends with a `@supports (animation-timeline: view())` block: on browsers that
  support CSS scroll-driven animations the headings and cards respond to the scroll on the
  compositor, and everywhere else they simply sit still. Nothing breaks without it.

`prefers-reduced-motion` is respected throughout: the page still shows everything, it just
stops moving.

---

## Structure

```
index.html               page shell, fonts, meta tags, structured data
public/work/             the design pieces, video posters, grain texture
public/media/            the nine video files
public/logos/            the brand logos
src/content/             all copy and data
src/components/          one file per section, plus Nav, Cursor, Grain, Intro, Marks
src/lib/motion.tsx       the motion primitives
src/styles/              base, sections, media (responsive)
```

## Deploy checklist

- [ ] `npm run build` finishes without errors
- [ ] `npm run preview` looks right at phone width and laptop width
- [ ] `npm run deploy` finishes and the live URL shows the new version

## Notes

- The images and videos are Beshoy's own work; the code is yours to edit.
- The site is client-rendered, which is fine for a portfolio. If search indexing matters
  later, add a prerender step (for example `vite-plugin-ssr` or a static export) rather than
  rewriting the page.
