import { cn } from "@/lib/utils";

/**
 * Per-page heading block. The gradient band now lives in the global
 * PageHeader (layout), so this is just the h1 + lede the page passes in,
 * with the decorative chess-coordinate marker kept at whisper volume.
 */
export function PageHero({
  square,
  children,
  className,
}: {
  square?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10", className)}>
      {square && (
        <p aria-hidden="true" className="mb-3 font-mono text-xs text-faint select-none">
          {square}
        </p>
      )}
      {children}
    </div>
  );
}
