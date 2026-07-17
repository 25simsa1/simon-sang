import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CoverArt, type CoverId } from "@/components/cover-art";
import { ShimmerImage } from "@/components/shimmer-image";
import type { Project } from "@/data/work";

/** Initials for the neutral fallback panel (e.g. "Project Sinan" -> "PS"). */
function monogram(title: string): string {
  const words = title.split(/\s+/).filter((w) => /^[A-Z0-9]/.test(w));
  return words.slice(0, 2).map((w) => w[0]).join("") || title[0]?.toUpperCase() || "·";
}

/**
 * Work-grid tile (Figma node 2:25): a rounded-26px media panel with the white
 * "Title • Year" pill floating bottom-left, and a one-line gray description
 * below the panel. The pill holds the card's h3 + stretched Link, so the whole
 * card is one link with no nested interactive elements.
 */
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article
      style={{ animationDelay: `${Math.min(index * 60, 300)}ms` }}
      className="card-enter project-card group relative"
    >
      <div
        className="project-media card-soft relative aspect-[16/10] overflow-hidden rounded-[26px] border border-border transition-transform duration-300 group-hover:scale-[0.99] motion-reduce:group-hover:scale-100"
      >
        {project.cover ? (
          <CoverArt id={project.cover as CoverId} />
        ) : project.image ? (
          <ShimmerImage
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 644px"
            className="object-cover"
            style={{ objectPosition: project.image.focal ?? "center" }}
          />
        ) : (
          // Neutral monogram fallback until real imagery exists. No fake art.
          <div className="flex h-full w-full items-center justify-center bg-bg-elevated dark:opacity-80">
            <span aria-hidden="true" className="font-mono text-2xl text-faint">
              {monogram(project.title)}
            </span>
          </div>
        )}
        {/* White pill stays white in both themes — it sits on imagery. */}
        <h3 className="absolute bottom-4 left-4 flex items-baseline gap-1 rounded-full bg-white/95 px-4 py-2 text-sm shadow-[0_4px_4px_rgba(0,0,0,0.05)]">
          <Link
            href={`/work/${project.slug}`}
            className="font-semibold text-[#111827] after:absolute after:inset-0 after:rounded-[26px]"
          >
            {project.shortTitle ?? project.title}
          </Link>
          <span className="font-normal text-[#6b7280]" aria-hidden="true">
            • {project.year}
          </span>
        </h3>
        {/* Blue pill (her try-it-btn 2:30): a SIBLING of the stretched link,
            layered above it with z-10, so the card stays one link with no
            nested interactive elements. */}
        {project.tryIt && (
          <a
            href={project.tryIt.href}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-2 text-[13px] font-semibold text-accent-fg shadow-[0_4px_4px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:scale-105 motion-reduce:hover:scale-100"
          >
            {project.tryIt.label}
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
      <p className="project-hover-text mt-3 px-1 text-base leading-snug text-muted">
        {project.blurb}
      </p>
    </article>
  );
}
