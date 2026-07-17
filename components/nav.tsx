"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Work is the home page; /work/* case studies still belong to the Work tab.
    Writing stays reachable from the footer (and direct URLs) — the pill nav
    holds the four Figma tabs, with Play in the mock's "Art" slot. */
const tabs = [
  { label: "Work", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Play", href: "/play" },
  { label: "Art", href: "/art" },
  { label: "About", href: "/about" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/work");
  return pathname === href || pathname.startsWith(href + "/");
}

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="relative z-[var(--z-nav)] flex justify-center px-5 pb-2 pt-6">
      <nav aria-label="Primary">
        {/* Segmented pill (Figma node 2:16): gray track, frosted-glass sliding
            indicator on the active tab. Real links, the pill just follows. */}
        <ul className="flex items-center gap-1 rounded-full bg-bg-elevated/80 p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-md">
          {tabs.map((tab) => {
            const active = isActive(pathname, tab.href);
            return (
              <li key={tab.href} className="relative">
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative z-10 block rounded-full px-4 py-2 text-[15px] transition-colors duration-200 sm:px-6",
                    active
                      ? "font-semibold text-fg"
                      : "text-muted transition-[background-color,color] hover:bg-bg/60 hover:text-fg"
                  )}
                >
                  {tab.label}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/75 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-[4px] dark:bg-white/10 dark:shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.08)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
