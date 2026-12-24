# CLAUDE.md — vinrsr.com

Kevin's portfolio: papers pinned to a dark board. The design lives in `vinrsr-redesign/`. Read `vinrsr-redesign/BUILD.md` before changing how anything looks; `pages/*.html` there are the source of truth.

## Rules

- Never commit or push. Leave changes in the working tree; Kevin commits and pushes.
- All copy comes from `content/site.ts`. Never invent facts, and don't shorten or reword without asking.
- Keep internal product names generic; Star Capital may be named. This repo is public, so that covers docs, comments and commit messages too.
- The files in `components/art/` are drawings copied from the design. Never regenerate, simplify or hand-edit them.
- Never use red against green to carry meaning: Kevin is red-green colorblind. Keep contrast high.
- No animation, 3D or UI libraries: HTML, SVG, CSS and a little plain TypeScript. Kevin wants the site smooth and interactive, which overrides the "almost no motion" rule in `BUILD.md`. With reduced motion on, nothing moves at all.
- Before each PR: run a code review and a security scan.

## Branches and backups

- `redesign` holds this site. `main` is the live site and stays on the old version until Kevin merges.
- Oldest site: tag `portfolio-v1`, and a runnable copy in `../portfolio-v1`.
- Island version: a copy in `../portfolio-v2-island` (run `npm install` there first). It was never committed, so that folder is the only copy.
- Never move or delete these.

## Commands

```bash
npm run dev      # dev server (Next.js + Turbopack) at http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint (next/core-web-vitals + next/typescript)
```

There is no test suite. A Husky pre-push hook runs `npm run build`, so a push fails if the build fails.

## Structure

Next.js App Router and TypeScript, folders at the repo root. `@/*` maps to the root. Every page is static.

- `content/site.ts` — all texts and lists, typed.
- `app/` — `layout.tsx` (fonts, metadata), `globals.css` (colors, reset, reduced motion), the `(site)/` group. Its `layout.tsx` holds the board, the logo and the notes (the menu), so they keep the same size and place on every page. Inside it: `page.tsx` (home) and `(papers)/` with `experience/`, `highlights/`, `skills/`, `projects/`, `contact/`. `opengraph-image.png` is a screenshot of the home page: retake it at 1200x630 when the home page changes.
- `components/` — `Board` (frame and background), `Notes` (the way to other pages: small versions of the home papers, without tape, instead of the menu bar in `BUILD.md`. The current one has a chalk line under it. They scroll away with the page, come back when you scroll up or reach the end, and fall off the board on the way to the home page), `Sheet` (a paper with torn edges and lines), `Tape` (`CornerTapes` for the big papers: two or four pieces, placed differently on every paper. Taped papers never move. `SmallTape` holds the company logos on the experience page: only their loose bottom lifts a little under the mouse), `Pin` (holds the papers that swing: the home papers, the project pictures and the resume on the contact page. A paper leans to its heavier side, so with the pin right of the middle it turns a bit to the left), `Logo` and `rope.ts` (the hanging sign, a small rope simulation. It can be grabbed, but it's not a link. A pull down switches the light, a very hard pull breaks the rope: the sign falls, and is pulled up again with a knot), `Light` and `lightSwitch.ts` (the dark with a flashlight around the mouse. `ink.ts` shows the drawings again above it, with a glow. Off after a refresh), `Swing` (things with `data-swing` swing around their pin when the mouse brushes them: the home papers, the resume on the contact page, the project pictures and the menu papers. Sticky notes stay still. Kevin also tried growing, tilting, bending and lifting papers, and swinging taped ones, and none felt right), `StickyNote` (the big note on the contact page), `Opening` (inside a link: a chalk line while the next page is loading), `Photo` (a project picture that opens bigger in a popup. A project without a live site can have a `demo`, an animated picture that only plays in the popup), `OutLink` (links to other websites open in a new tab), `Chalk` and `ink.ts` (a piece of chalk to draw on the board and the papers, just for fun. Everything with `data-ink` gets its own canvas at the first line: "chalk" on the board only, "pen" on light papers and pictures, "white-pen" on blue papers, "gold-pen" on dark pictures. A picked color replaces these everywhere. Give a new paper this too. `smooth.ts` corrects a line a little when it's finished. Nothing is saved: a refresh cleans it. Without the chalk in hand the page works as always), `PageTitle`, `Handwritten`, `Points`, `Toggle`.
- `components/art/` — handwriting, doodles, torn edges and board texture.
- `public/` — project pictures in `projects/` (close-ups, so they stay readable at 430px wide), company logos in `experience-logo/`, and the resume.

## Good to know

- Text on ruled paper uses a 32px line height so the words sit on the lines. Keep spacing there in steps of 32px.
- From 1180px wide, every page sits on the same 1360px wide board, scaled by `--z` in `app/globals.css` so the 872px high home page fits one screen. `--z` never goes above 1: Kevin wants text at a normal website size, also on his ultrawide screen. The detail papers are 1140px wide and scaled once more by `--page`, so their text is about 17px. The logo must sit at the same point on every page, also when only one of them has a scrollbar. Below that the home papers wrap into columns. The home papers keep about 25px between them: `--fit` makes them a bit smaller when the window has no spare width, `--spread` moves them apart when it does.
- Titles are drawings with the real words hidden beside them. A new project without a drawing falls back to a normal title in the handwriting font.
- A new job, project, story or skill only needs an entry in `content/site.ts`. The papers on the home page have a fixed size on desktop, so check them after adding one.
- Motion: animate the separate `translate`, `rotate` and `scale` properties, because `transform` holds the tilt of a paper. The class `reveal` (appears while scrolling) is in `app/globals.css`. So is `link`: the underline of every text link, a pen stroke that is hidden until hover, then written from left to right, and fades when the mouse leaves. Touch screens always show it. Kevin wants it calm: the logo only moves when grabbed, titles don't write themselves, and the Experience timeline is always complete.
- Keep motion light: move things with `translate`, `rotate` or `opacity` through an animation (like `Swing`) or `will-change` while they move (like the logo), so the browser doesn't draw them again for every frame. No `filter: drop-shadow` on the big papers: `Sheet` has its own cheap shadow.
- Page styles that change a shared component need a more specific selector, like `.paper .points li`. The order in which style files load can change.
- Use the variables in `app/globals.css` for colors, easing and shadows. The light comes from the top left everywhere, so every shadow falls to the bottom right. Put the shadow on an element that isn't turned much, because it turns along.
