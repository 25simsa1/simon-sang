import Image from "next/image";
import Link from "next/link";
import { DecodeText } from "@/components/decode-text";
import { site } from "@/data/site";

/** Inline 16px logo marks for the credentials line (grayscale so they sit
    quietly in the text, her Apple-glyph treatment). */
const previously = [
  { name: "Parsifal", logo: "/work/logos/parsifal.png" },
  { name: "NeuralSeek", logo: "/work/logos/neuralseek.png" },
  { name: "Mangusta Capital", logo: "/work/logos/mangusta.png" },
];

/**
 * Global gradient header band (Figma node 2:7), shown on every page like
 * michelle-liu.com's: lowercase wordmark + tagline on the left, availability
 * badge on the right, pill nav below. The wordmark is a plain link — each
 * page keeps its own h1.
 */
export function PageHeader() {
  return (
    <div className="hero-gradient grain relative">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 pb-14 pt-10 sm:flex-row sm:items-center sm:px-16">
        <div>
          <p className="text-4xl font-medium tracking-[0.0125em] text-[#374151] dark:text-fg">
            <Link href="/">
              <DecodeText text="simon sang" />
            </Link>
          </p>
          <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-base text-muted sm:text-lg">
            {site.tagline} Previously at{" "}
            {previously.map((c, i) => (
              <span key={c.name} className="inline-flex items-center gap-1">
                <Image
                  src={c.logo}
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                  className="inline-block rounded-full opacity-80 grayscale"
                />
                {c.name}
                {i < previously.length - 2 ? "," : i === previously.length - 2 ? ", &" : "."}
              </span>
            ))}
          </p>
        </div>
        {/* Availability badge (Figma status-badge 2:12): white pill, pulsing
            green dot. The dot stays green even though the accent is blue. */}
        <p className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 shadow-[0_1px_4px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/10">
          <span
            className="pulse-dot inline-block h-2 w-2 shrink-0 rounded-full bg-[#16a34a] dark:bg-[#4ade80]"
            style={{ "--pulse-color": "#16a34a" } as React.CSSProperties}
            aria-hidden="true"
          />
          <span className="text-[13px] font-medium text-[#4b5563] dark:text-[#d4d4d4]">
            available for work
          </span>
        </p>
      </div>
    </div>
  );
}
