import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { research } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Selected papers, prototypes, and industry systems, focused on explainability, multimodal reasoning, and governance.",
};

/**
 * Editorial abstract cards (the Figma research-card pattern): where the Work
 * grid is visual media tiles, these read like paper abstracts — eyebrow
 * category, title • year, two-line description, method tags. The only
 * interactive element per card is the optional external link.
 */
export default function ResearchPage() {
  return (
    <div>
      <PageHero square="Nc3">
        <h1 className="text-3xl font-medium tracking-[0.0125em] sm:text-4xl">Research</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Selected papers, prototypes, and industry systems, focused on explainability,
          multimodal reasoning, and governance.
        </p>
      </PageHero>

      <Reveal>
        <ul className="flex flex-col gap-4">
          {research.map((entry, i) => (
            <li key={entry.title}>
              <article
                style={{ animationDelay: `${Math.min(i * 60, 300)}ms` }}
                className="card-enter card-soft rounded-[26px] border border-border bg-bg p-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                    <p className="text-[13px] font-medium uppercase tracking-wider text-muted">
                      {entry.category}
                    </p>
                    <h2 className="text-base font-medium">{entry.title}</h2>
                    <p className="text-base text-muted" aria-hidden="true">
                      • {entry.year}
                    </p>
                  </div>
                  {entry.link && (
                    <a
                      href={entry.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-accent transition-colors duration-200 hover:text-fg"
                    >
                      {entry.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {entry.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Methods and tools">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 text-[13px] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
