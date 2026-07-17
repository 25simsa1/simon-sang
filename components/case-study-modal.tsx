"use client";

import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { Maximize2, X } from "lucide-react";

/**
 * Route-backed case-study overlay (Figma modal-card 2:114). Radix Dialog
 * supplies the accessibility load-bearing parts: focus trap, Escape close,
 * backdrop click, body scroll lock, aria wiring. Closing navigates back, so
 * the URL and the modal stay in lockstep. The expand control is a plain <a>
 * to the same /work/[slug] URL — the full reload escapes the route
 * interception and lands on the standalone page (the mock's fullscreen mode).
 */
export function CaseStudyModal({
  title,
  slug,
  children,
}: {
  title: string;
  slug: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <Dialog.Root defaultOpen onOpenChange={(open) => !open && router.back()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[var(--z-modal-backdrop)] bg-fg/30 backdrop-blur-[2px]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[var(--z-modal)] max-h-[85vh] w-[min(58rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[26px] bg-bg p-6 shadow-[var(--shadow-soft)] sm:p-8"
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">Project case study</Dialog.Description>
          {/* Expand + close (Figma 2:121): gray 40px circles, top-right. */}
          <div className="absolute right-6 top-6 flex items-center gap-3 sm:right-8 sm:top-8">
            <a
              href={`/work/${slug}`}
              aria-label="Open as full page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bg-elevated text-muted transition-colors duration-200 hover:text-fg"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </a>
            <Dialog.Close
              aria-label="Close"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-bg-elevated text-muted transition-colors duration-200 hover:text-fg"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
