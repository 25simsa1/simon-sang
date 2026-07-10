# State

## What this is

simonsang.com, Simon's personal site. Next.js 16 App Router, TypeScript, Tailwind v4, Framer Motion, shadcn/ui primitives. No CMS, content lives in typed `data/*.ts` files and `content/*.mdx`. Deploys to Vercel with zero config.

## Current status

- Core pages are built (home, about, work, writing, play). Hero has an ambient chess-piece field, added and then made visible, then hugged to the band edges across the last three commits.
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
