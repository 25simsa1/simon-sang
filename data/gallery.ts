export type Artwork = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * "People of the KC Streetcar" — Simon's ink-and-watercolour figure studies of
 * riders on the Kansas City streetcar. One continuous series, so the gallery
 * shows them as a single masonry wall rather than titled one-offs.
 */
export const gallery = {
  title: "People of the KC Streetcar",
  blurb:
    "Ink and watercolour studies of strangers on the KC Streetcar. Same pen, same bench, a different life every few minutes.",
} as const;

export const artworks: Artwork[] = [
  {
    src: "/gallery/transit-01.webp",
    alt: "Ink and watercolour drawing of a bearded man in headphones and a light vest, one arm flung out as he steadies himself",
    width: 1080,
    height: 1440,
  },
  {
    src: "/gallery/transit-02.webp",
    alt: "Ink and watercolour drawing of an older grey-haired man in a black jacket and pale trousers, hands clasped in front of him",
    width: 1052,
    height: 1280,
  },
  {
    src: "/gallery/transit-03.webp",
    alt: "Ink drawing of a young man in a beanie dozing off, seated with a skateboard tipped under his feet",
    width: 768,
    height: 960,
  },
  {
    src: "/gallery/transit-04.webp",
    alt: "Ink and watercolour drawing of a man in a flat cap and dark coat reading his phone, a tan shopping bag in one hand",
    width: 1080,
    height: 1281,
  },
  {
    src: "/gallery/transit-05.webp",
    alt: "Ink and watercolour drawing of a woman with pink hair in a cap and white parka, holding a pole and looking at her phone",
    width: 1080,
    height: 1349,
  },
  {
    src: "/gallery/transit-06.webp",
    alt: "Ink and watercolour drawing of a man in a fedora and glasses with coral trousers, leaning against a pole with his phone",
    width: 1080,
    height: 1252,
  },
  {
    src: "/gallery/transit-07.webp",
    alt: "Ink and watercolour drawing of a woman with long dark hair in a cream jacket and track pants, holding a coffee cup",
    width: 1080,
    height: 1417,
  },
  {
    src: "/gallery/transit-08.webp",
    alt: "Ink and pencil drawing of a person in a hood and glasses and a denim jacket, seated with a bag on their lap",
    width: 1080,
    height: 1349,
  },
  {
    src: "/gallery/transit-09.webp",
    alt: "Ink and watercolour drawing of three riders side by side on a streetcar bench, each lost in their own world",
    width: 1080,
    height: 1043,
  },
  {
    src: "/gallery/transit-10.webp",
    alt: "Ink and watercolour drawing of a couple seated close together, each holding a paper takeout bag",
    width: 1080,
    height: 996,
  },
];
