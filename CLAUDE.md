@AGENTS.md

# simonsang.com

Simon's personal portfolio site. Personality-first, not a resume. Next.js (App Router) + TypeScript + Tailwind v4 + Framer Motion.

## Session protocol

At session start, read `docs/STATE.md` and `docs/ARCHITECTURE.md` before acting. After a work chunk, update `docs/STATE.md` with what changed, what's in flight, and next steps.

## Hard rules

- This is a personality-first site, not a resume. Don't let it drift toward CV/portfolio-deck conventions.
- Chess motif stays at low dosage, decorative `aria-hidden` coordinate markers, board-pattern fallback tiles, accent-green selection highlight. Do not expand it (the old 8-file board grid and knight-move easter egg were retired on purpose).
- `EDIT ME` markers (`data/lore.ts`, `data/shelf.ts`) mark spots intentionally left for Simon's own voice or links. Never fill these in with invented content, only flag them.
- Accessibility invariants, do not break these:
  - Cards are a single `<Link>`/`<a>` with stretched-link, no nested interactive elements.
  - Nav items are real links, no JS-only navigation.
  - All text meets WCAG AA 4.5:1 in both themes.
  - Every animation respects `prefers-reduced-motion`.
  - Focus is always visible (global 2px accent outline with offset).
  - One `<h1>` per page; `<main>`, `<nav>`, `<footer>` landmarks; skip link.
  - Chess boards and the rating chart have text equivalents (move lists, FEN, sr-only data table).
  - Fonts self-hosted via `next/font`, no render-blocking font requests.
- `npm run dev` / `npm run build` both run `predev`/`prebuild` hooks (`generate-changelog.js`, `fetch-chess-snapshot.js`) first, don't hand-edit `data/generated/*.json`.
- shadcn's `--primary`/`--popover`/`--ring` etc. are mapped onto the site's own palette in `app/globals.css`; if `npx shadcn add` rewrites `:root`/`.dark`, restore from git before committing.
- Lint with `npm run lint` (ESLint 9 flat config).

## Orientation

See `docs/ARCHITECTURE.md` for the code map and `docs/STATE.md` for current status.
