# Architecture

## Stack

Next.js 16 (App Router), TypeScript, React 19, Tailwind CSS v4, Framer Motion, shadcn/ui (Radix primitives), MDX for long-form content, chess.js + react-chessboard for the chess features, Recharts for the rating chart.

## Routing (`app/`)

- `app/layout.tsx` - root layout, fonts (Figtree via `next/font/google`, Geist Mono), theme provider, cursor follower, skip link and landmark structure.
- `app/page.tsx` - home page (hero, sections).
- `app/about/page.tsx` - about page, essay/principles/failures pulled from `data/about.ts`.
- `app/work/page.tsx` - roles and project cards from `data/work.ts`.
- `app/writing/page.tsx` - post index built from `content/*.mdx` via `lib/posts.ts`.
- `app/play/page.tsx` - chess games, rating chart, and puzzle from `data/chess.ts` and `lib/chesscom.ts`.
- `app/@modal/default.tsx` - parallel route slot backing the case-study modal.
- `app/not-found.tsx` - 404 page.
- `app/globals.css` - all design tokens (site palette plus shadcn token remapping).

## Data layer (`data/`)

Typed content files, no CMS or database. Each file is a single source of truth for one section of the site.

- `site.ts` - name, tagline, socials, resume link.
- `now.ts` - the "Now" block.
- `work.ts` - roles and project cards (currently has an uncommitted local edit, see `docs/STATE.md`).
- `chess.ts` - annotated games and the weekly puzzle (FEN + SAN).
- `shelf.ts` - books/music/games shelf entries and photos.
- `lore.ts` - lore cards shown on `/play`.
- `quotes.ts` - favorite quotes for `/about`.
- `esports.ts` - esports section content.
- `about.ts` - about-page essay, principles, failure story.
- `generated/` - build-time output, not hand-edited (`chess.json` snapshot, `changelog.json`).

## Library code (`lib/`)

- `posts.ts` - reads and parses `content/*.mdx` (frontmatter via gray-matter, reading time), exposes `getAllPosts`/`getPost`.
- `chesscom.ts` - Chess.com API client for live ratings, backed by the `data/generated/chess.json` fallback snapshot when the API is unavailable.
- `utils.ts` - small shared helpers (`cn` class merge, etc).

## Components (`components/`)

Presentational and interactive pieces used across pages. Notable ones

- `hero-pieces.tsx`, `grid-pulse.tsx`, `knight-tour.tsx` - chess-motif decorative elements (`aria-hidden`).
- `chess-game.tsx`, `chess-lazy.tsx`, `puzzle.tsx`, `rating-chart.tsx` - the interactive chess features on `/play`.
- `case-study.tsx`, `case-study-modal.tsx`, `project-card.tsx` - work-page project display, backed by the `@modal` parallel route.
- `shelf-rows.tsx`, `shimmer-image.tsx` - shelf grid and its loading-shimmer image wrapper.
- `nav.tsx`, `footer.tsx`, `page-hero.tsx`, `section.tsx` - page chrome and layout primitives.
- `cursor-follower.tsx` - custom cursor (dot + trailing ring), opt-in via a `.custom-cursor` class on `<html>` so touch/reduced-motion/no-JS keep the native pointer.
- `decode-text.tsx`, `reveal.tsx` - text-scramble and scroll-reveal animation helpers.
- `theme-provider.tsx`, `theme-toggle.tsx` - light/dark theme (light is default).
- `local-time.tsx`, `changelog-link.tsx`, `quote.tsx` - small display widgets.
- `components/ui/` - shadcn/ui generated primitives.

## Build-time scripts (`scripts/`)

Run via `predev`/`prebuild` npm hooks before every dev server start and every production build.

- `generate-changelog.js` - writes `data/generated/changelog.json` from the last git commit, backs the footer's changelog date.
- `fetch-chess-snapshot.js` - refreshes `data/generated/chess.json`, a build-time fallback for live Chess.com ratings.
- `fetch-chess-game.js` - manual CLI (`npm run fetch-game <url>`), prints PGN from a Chess.com game/month archive for pasting into `data/chess.ts`.
