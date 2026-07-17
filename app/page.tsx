import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { placeholderProjects } from "@/data/work";
import { now, nowLinks } from "@/data/now";

const nowRows = [
  { label: "building", value: now.building, href: nowLinks.building },
  { label: "reading", value: now.reading, href: nowLinks.reading },
  { label: "playing", value: now.playing, href: nowLinks.playing },
];

/**
 * The Work tab (home): the global PageHeader carries the wordmark and
 * tagline, so this page is the project grid itself — Figma's layout where
 * the work greets you right under the nav.
 */
export default function HomePage() {
  return (
    <div>
      <h1 className="sr-only">Work</h1>

      {/* TEMPORARY: the six Figma mock cards, per Simon (2026-07-17). Swap
          back to `projects` before launch — see the note in data/work.ts. */}
      <ul className="grid gap-x-6 gap-y-10 pt-4 sm:grid-cols-2">
        {placeholderProjects.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} index={i} />
          </li>
        ))}
      </ul>

      {/* NOW, compressed: one compact strip below the grid. */}
      <Reveal delay={0.2}>
        <section className="mt-16" aria-labelledby="now-heading">
          <div className="flex items-baseline justify-between">
            <h2 id="now-heading" className="text-sm font-medium uppercase tracking-wider text-muted">
              Now
            </h2>
            <p className="font-mono text-xs text-faint">updated {now.updated}</p>
          </div>
          <dl className="mt-3 divide-y divide-border overflow-hidden rounded-lg border border-border">
            {nowRows.map((row) => (
              <div
                key={row.label}
                className="group relative flex items-baseline gap-4 px-4 py-2.5 transition-colors duration-200 hover:bg-bg-elevated/60"
              >
                <dt className="w-20 shrink-0 font-mono text-xs uppercase tracking-wider text-muted">
                  {row.label}
                </dt>
                <dd className="min-w-0 truncate text-sm leading-relaxed">
                  {/* Stretched link: the whole row is one <a>. */}
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {row.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <Reveal delay={0.35}>
        <p className="mt-12 text-sm text-muted">
          The chess lives under{" "}
          <Link href="/play" className="text-accent underline underline-offset-4">
            Play
          </Link>
          {". The resume stuff is parked under "}
          <Link href="/work" className="text-accent underline underline-offset-4">
            work history
          </Link>
          , where it belongs.
        </p>
      </Reveal>
    </div>
  );
}
