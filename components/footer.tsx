import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { ChangelogLink } from "@/components/changelog-link";
import { LocalTime } from "@/components/local-time";
import { ThemeToggle } from "@/components/theme-toggle";
import changelog from "@/data/generated/changelog.json";

/** Footer nav mirrors the pill tabs, plus the pages that live off-tab. */
const footerNav = [
  { label: "Work", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Play", href: "/play" },
  { label: "Art", href: "/art" },
  { label: "About", href: "/about" },
  { label: "Writing", href: "/writing" },
  { label: "Work history", href: "/work" },
  { label: "Resume", href: site.resume },
];

/** Text-initial chips, straight from the mock (lucide dropped brand icons). */
const socials = [
  { label: "GitHub", href: "https://github.com/25simsa1", initials: "Gh" },
  { label: "LinkedIn", href: "https://linkedin.com/in/simonsang", initials: "In" },
];

/**
 * Four-column footer (Figma node 2:75): wordmark + one-liner, navigation,
 * connect, then socials with the local clock and theme toggle. The changelog
 * and lapsang line survive in the small-print row below.
 */
export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-[21rem]">
            <p className="text-[28px] font-medium text-fg">simon sang</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{site.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[15px] font-semibold">navigation</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[15px] font-semibold">connect</p>
            <p className="mt-3">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-1 text-[15px] font-medium text-accent"
              >
                <span className="gradient-text-animated font-semibold">
                  Let&rsquo;s work together!
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
            <p className="mt-2.5 text-[15px] text-muted">{site.email}</p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <ul className="flex gap-2">
              {socials.map(({ label, href, initials }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-sm font-bold text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <span aria-hidden="true">{initials}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <LocalTime city="Waterville" timeZone="America/New_York" />
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-faint sm:flex-row sm:items-baseline sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location} · Built with Next.js &amp;{" "}
            <a
              href="https://en.wikipedia.org/wiki/Lapsang_souchong"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-muted underline underline-offset-2 transition-colors duration-200 hover:text-accent"
            >
              lapsang souchong
            </a>
            . <span aria-hidden="true">☕︎</span>
          </p>
          <ChangelogLink date={changelog.lastUpdated} />
        </div>
      </div>
    </footer>
  );
}
