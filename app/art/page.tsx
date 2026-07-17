import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ShimmerImage } from "@/components/shimmer-image";
import { gallery, artworks } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Art",
  description: gallery.blurb,
};

/**
 * Art gallery: a masonry wall of the transit figure series. CSS columns keep
 * the mixed portrait/landscape aspect ratios intact (no uniform crop), and
 * each piece keeps its own dimensions so nothing is distorted.
 */
export default function ArtPage() {
  return (
    <div>
      <PageHero square="Bg5">
        <h1 className="text-3xl font-medium tracking-[0.0125em] sm:text-4xl">{gallery.title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{gallery.blurb}</p>
      </PageHero>

      <Reveal>
        <div className="gap-5 [column-fill:balance] columns-2 lg:columns-3">
          {artworks.map((art, i) => (
            <figure
              key={art.src}
              style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}
              className="card-enter card-soft relative mb-5 overflow-hidden rounded-[20px] border border-border break-inside-avoid"
            >
              <ShimmerImage
                src={art.src}
                alt={art.alt}
                width={art.width}
                height={art.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 30vw"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
