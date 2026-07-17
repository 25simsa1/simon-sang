import { ArrowUpRight } from "lucide-react";
import { ShimmerImage } from "@/components/shimmer-image";
import type { Project } from "@/data/work";

/**
 * Case-study body, shared by the route-backed modal and the plain
 * /work/[slug] page (Figma modal-card 2:114): title — year + role line,
 * description with a blue "Visit project" pill when a repo exists, the
 * gray meta panel (Timeline / Role / Stack), then the full image.
 */
export function CaseStudy({ project }: { project: Project }) {
  return (
    <div>
      {/* pr-28 keeps long titles clear of the modal's expand/close controls;
          on the plain page it just wraps the title a touch earlier. */}
      <div className="flex flex-wrap items-baseline gap-x-2 pr-28">
        <h2 className="text-2xl font-semibold tracking-tight">{project.title}</h2>
        <p className="text-base text-muted" aria-hidden="true">
          — {project.year}
        </p>
      </div>
      <p className="mt-1 text-sm font-medium text-muted">{project.role}</p>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex-1">
          <p className="text-[15px] leading-relaxed text-muted">{project.description}</p>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-opacity duration-200 hover:opacity-85"
            >
              Visit project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Meta panel (the Figma tools-grid): label left, value right. */}
        <dl className="flex w-full flex-col gap-3 rounded-2xl bg-bg-elevated p-4 text-sm sm:w-64 sm:shrink-0">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Timeline</dt>
            <dd className="text-right font-medium">{project.dates}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Role</dt>
            <dd className="text-right font-medium">{project.role}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Stack</dt>
            <dd className="text-right font-medium">{project.tags.join(", ")}</dd>
          </div>
        </dl>
      </div>

      {project.image && (
        <div
          className="relative mt-6 overflow-hidden rounded-2xl border border-border"
          style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}
        >
          <ShimmerImage
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 680px"
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}
