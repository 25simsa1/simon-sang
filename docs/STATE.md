# State

## What this is

simonsang.com, Simon's personal site. Next.js 16 App Router, TypeScript, Tailwind v4, Framer Motion, shadcn/ui primitives. No CMS, content lives in typed `data/*.ts` files and `content/*.mdx`. Deploys to Vercel with zero config.

## Current status

- **Pastel redesign (branch `pastel-redesign`, 2026-07-17):** site restyled to match a Figma spec Simon approved (file xhTVSPLP7Y6kBJujZ54Hh8, built via Figma Make from michelle-liu.com's design language). Accent went green → blue (#2563eb light / #7fb3ff dark; the mock's #3b82f6 fails AA on white), hero gradient went rose → pastel blue/lavender/pink (exact Figma stops), nav became a centered segmented pill (Work / Research / Play / About; Work tab = home, /work/* stays under it), project tiles became rounded-26px media panels with a white "Title • Year" pill + gray blurb below (new `year`/`blurb`/`shortTitle` fields on Project; `pill` field removed), new /research page renders editorial abstract cards from `data/research.ts`, footer became the 4-column Figma layout (wordmark, nav incl. Writing/Work history/Resume, connect, social initials chips + clock + theme toggle), case study restyled with the gray meta panel and blue "Visit project" pill.
- **Later same-day passes:** global header band + in-flow nav (Figma layout), 1440px canvas with 64px gutters, the six Figma mock cards on the home grid as loud placeholders (`placeholderProjects`; swap to `projects` before launch), hover-revealed card descriptions (her .project-hover-text recipe, focus-within + mobile-visible), Try it out pills as stretched-link siblings, cover-art zoom on hover, animated gradient CTA text (AA-restopped), blinking clock colon, blue selection, squircle corners where supported, 12s gradient drift, and the restyled Figma modal card with an expand-to-full-page control.
- Grid-pulse ambient layer is disabled (`--gridpulse-opacity: 0`): on the pastel canvas the blue sweep read as a rendering glitch. Knob and component survive; knight tour, board hairlines, and hero pieces still carry the chess motif.
- Tagline is now "Math, econ, and a comp sci minor at Colby College."; meta description is "pursuing the passionate sense of the potential" (both Simon's wording).
- Core pages are built (home, about, work, writing, play). Hero has an ambient chess-piece field.
- Chess win/loss/draw record was removed from the Play page in favor of the live rating chart and annotated games.
- Three MDX posts exist in `content/`, `honest-research-fee-gap`, `resign-or-play-on`, `why-arc-agi-3-is-hard`.
- `data/work.ts` has an uncommitted local edit in progress (not part of this doc pass, left alone).
- Placeholder `public/resume.pdf` and the `EDIT ME` markers in `data/lore.ts` (a placeholder year) and `data/shelf.ts` (Goodreads/Spotify profile links) are still open, flagged in the README as pre-launch todos.

## In flight

- No active feature branch, work happens directly on `main`.
- `data/work.ts` has uncommitted changes as of this writing, check `git status` before assuming it's clean.

## Next steps

- Fill in the three `EDIT ME` markers before launch (real Goodreads/Spotify profile links, the lore card's actual year).
- Replace the placeholder `public/resume.pdf`.
- Keep the footer changelog and chess snapshot scripts (`predev`/`prebuild`) in mind when changing build config, they must keep running before dev/build.

## Open questions

- No experiment log kept for this repo. This is a shipped personal site, not a research project, changes are tracked via git history and this file.

## Recent history

- 401450a - show hero pieces from 1024px and hug them to the band edges
- 994d089 - make the hero chess-piece field clearly visible
- 2b0ed89 - remove chess win/loss/draw record from the Play page
- c815c20 - add ambient chess-piece field to the hero margins
- 6df58e7 - build out portfolio site, pages, writing, and projects with cover art
- 01a5ddd - initial commit from Create Next App
