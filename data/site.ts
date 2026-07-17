export const site = {
  name: "Simon Sang",
  url: "https://simonsang.com", // update when you pick a domain
  tagline: "Math, econ, and a comp sci minor at Colby College.",
  description: "pursuing the passionate sense of the potential",
  email: "simonlapsang@gmail.com",
  location: "Kansas City, KS / Waterville, ME",
  resume: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/25simsa1" },
    { label: "LinkedIn", href: "https://linkedin.com/in/simonsang" },
    { label: "Email", href: "mailto:simonlapsang@gmail.com" },
  ],
} as const;

/**
 * Decorative chess-coordinate markers for each page.
 * Play gets a gambit, Work gets castling — the safe, necessary move.
 */
export const pageSquares: Record<string, string> = {
  home: "e4",
  play: "g4",
  writing: "Nf3",
  work: "O-O",
  about: "Kg2",
};
