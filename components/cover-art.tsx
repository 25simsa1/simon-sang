/**
 * Animated card covers: the six Figma "Card Covers" frames (page 23:2 in the
 * design file) rebuilt as inline SVG so they can move. Geometry and palette
 * mirror the Figma originals; animation classes (cover-*) are defined in
 * globals.css and only run while the parent .project-card is hovered or
 * focused, and never under prefers-reduced-motion.
 *
 * Each svg uses preserveAspectRatio="slice" so it behaves like object-cover.
 */

const VB = "0 0 1248 832";
const slice = "xMidYMid slice";

function Svg({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={VB}
      preserveAspectRatio={slice}
      role="img"
      aria-label={label}
      className="h-full w-full"
    >
      {children}
    </svg>
  );
}

/** Soft drop shadow shared by all covers (her card shadow, as an SVG filter). */
function SoftShadow({ id }: { id: string }) {
  return (
    <filter id={id} x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#8c99bf" floodOpacity="0.28" />
    </filter>
  );
}

function DealfinderCover() {
  const tag = (
    x: number,
    y: number,
    rot: number,
    fill: string,
    ring: boolean,
    cls: string,
    shadowId: string
  ) => (
    <g className={cls} transform={`rotate(${rot} ${x + 200} ${y + 115})`}>
      <rect
        x={x}
        y={y}
        width="400"
        height="230"
        rx="40"
        fill={fill}
        stroke={ring ? "#2563eb" : "none"}
        strokeWidth={ring ? 6 : 0}
        filter={`url(#${shadowId})`}
      />
      <circle cx={x + 48} cy={y + 48} r="18" fill="#ffffff" />
      <rect x={x + 90} y={y + 130} width="180" height="26" rx="13" fill="#ffffff" opacity="0.85" />
    </g>
  );
  return (
    <Svg label="Illustration of three pastel price tags fanned out, the cheapest one ringed in blue with a green check">
      <defs>
        <SoftShadow id="df-sh" />
      </defs>
      <rect width="1248" height="832" fill="#f8fafc" />
      {tag(240, 170, -8, "#f5e2ff", false, "cover-float-a", "df-sh")}
      {tag(430, 250, -3, "#fde9fa", false, "cover-float-b", "df-sh")}
      {tag(620, 330, 4, "#d5e0ff", true, "cover-float-c", "df-sh")}
      <g className="cover-pop" style={{ transformOrigin: "994px 344px" }}>
        <circle cx="994" cy="344" r="44" fill="#baf7d0" filter="url(#df-sh)" />
        <path
          d="M 974 344 L 988 358 L 1016 326"
          fill="none"
          stroke="#16a34a"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Svg>
  );
}

function BenefitFinderCover() {
  const palette = ["#fccdb5", "#d5e0ff", "#ddcbf8", "#baf7d0", "#ffe6b3", "#fdd9ec"];
  const matched = [1, 3, 7];
  const tiles = [];
  for (let i = 0; i < 9; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 274 + col * 250;
    const y = 116 + row * 190;
    const hit = matched.includes(i);
    tiles.push(
      <g key={i}>
        <rect
          x={x}
          y={y}
          width="220"
          height="160"
          rx="36"
          fill={palette[i % palette.length]}
          opacity={hit ? 1 : 0.55}
          filter="url(#bf-sh)"
        />
        {hit && (
          <g
            className={`cover-pop-${matched.indexOf(i) + 1}`}
            style={{ transformOrigin: `${x + 212}px ${y + 12}px` }}
          >
            <circle cx={x + 212} cy={y + 12} r="28" fill="#16a34a" filter="url(#bf-sh)" />
            <path
              d={`M ${x + 199} ${y + 12} L ${x + 208} ${y + 21} L ${x + 226} ${y + 1}`}
              fill="none"
              stroke="#ffffff"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    );
  }
  return (
    <Svg label="Illustration of a pastel grid of program tiles, three marked with green checks">
      <defs>
        <SoftShadow id="bf-sh" />
      </defs>
      <rect width="1248" height="832" fill="#fcf9f1" />
      {tiles}
    </Svg>
  );
}

function ThroughlineCover() {
  const pageCard = (x: number, y: number, hl: number, cls: string) => (
    <g className={cls}>
      <rect x={x} y={y} width="270" height="360" rx="28" fill="#ffffff" filter="url(#tl-sh)" />
      {[0, 1, 2, 3, 4].map((l) => {
        const isHl = l === hl + 1;
        return (
          <rect
            key={l}
            x={x + 36}
            y={y + 52 + l * 56}
            width={isHl ? 200 : 170 - (l % 3) * 20}
            height="18"
            rx="9"
            fill={isHl ? "#d5e0ff" : "#eceff2"}
          />
        );
      })}
    </g>
  );
  return (
    <Svg label="Illustration of three document pages joined by a single blue thread through their highlighted lines">
      <defs>
        <SoftShadow id="tl-sh" />
      </defs>
      <rect width="1248" height="832" fill="#fff8fb" />
      {pageCard(160, 200, 1, "cover-float-a")}
      {pageCard(490, 150, 2, "cover-float-b")}
      {pageCard(820, 230, 0, "cover-float-c")}
      <path
        className="cover-draw"
        pathLength={1}
        d="M 155 380 C 305 310 395 370 485 348 C 585 324 655 280 795 308 C 915 332 955 410 1095 398"
        fill="none"
        stroke="#2563eb"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {[
        [330, 348],
        [640, 306],
        [1090, 396],
      ].map(([x, y], i) => (
        <circle
          key={i}
          className={`cover-pop-${i + 1}`}
          style={{ transformOrigin: `${x}px ${y}px` }}
          cx={x}
          cy={y}
          r="14"
          fill="#2563eb"
          stroke="#ffffff"
          strokeWidth="6"
        />
      ))}
    </Svg>
  );
}

function TakeMeterCover() {
  // Half-donut gauge: three stroked arcs on a circle of r=283.5 (stroke 133)
  // centered at (624, 530), sweeping the top half like the Figma arcData.
  const cx = 624;
  const cy = 530;
  const r = 283.5;
  const arc = (a0: number, a1: number, color: string) => {
    const rad = (d: number) => (d * Math.PI) / 180;
    const x0 = cx + r * Math.cos(rad(a0));
    const y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1));
    const y1 = cy + r * Math.sin(rad(a1));
    return (
      <path
        d={`M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`}
        fill="none"
        stroke={color}
        strokeWidth="133"
      />
    );
  };
  return (
    <Svg label="Illustration of a pastel gauge from cool green to molten rose, needle leaning hot">
      <defs>
        <SoftShadow id="tm-sh" />
      </defs>
      <rect width="1248" height="832" fill="#f6f8fc" />
      <g filter="url(#tm-sh)">
        {arc(180, 240, "#baf7d0")}
        {arc(242, 300, "#ffe6b3")}
        {arc(302, 360, "#fec6c8")}
      </g>
      <g className="cover-sweep" style={{ transformOrigin: "624px 530px" }}>
        <rect x="616" y="292" width="16" height="250" rx="8" fill="#374151" transform="rotate(38 624 530)" />
      </g>
      <circle cx="624" cy="530" r="45" fill="#ffffff" stroke="#374151" strokeWidth="10" filter="url(#tm-sh)" />
      <circle className="cover-blink" cx="962" cy="272" r="22" fill="#ef4444" />
    </Svg>
  );
}

function SessionPrepCover() {
  const pill = (
    label: string,
    y: number,
    bg: string,
    fg: string,
    ring: boolean,
    cls: string
  ) => (
    <g className={cls}>
      <rect
        x="414"
        y={y}
        width="420"
        height="120"
        rx="60"
        fill={bg}
        stroke={ring ? "#16a34a" : "none"}
        strokeWidth={ring ? 6 : 0}
        filter="url(#sp-sh)"
      />
      <text
        x="624"
        y={y + 74}
        textAnchor="middle"
        fontSize="44"
        fontWeight="600"
        letterSpacing="4"
        fill={fg}
        fontFamily="inherit"
      >
        {label}
      </text>
    </g>
  );
  return (
    <Svg label="Illustration of GO, CAUTION, and BLOCK pastel pills on a journal card, GO ringed in green">
      <defs>
        <SoftShadow id="sp-sh" />
      </defs>
      <rect width="1248" height="832" fill="#f9fcf9" />
      <rect x="344" y="110" width="560" height="620" rx="40" fill="#ffffff" filter="url(#sp-sh)" />
      {pill("GO", 180, "#baf7d0", "#0d753a", true, "cover-glow-1")}
      {pill("CAUTION", 350, "#ffe6b3", "#925e05", false, "cover-glow-2")}
      {pill("BLOCK", 520, "#fec6c8", "#a11c26", false, "cover-glow-3")}
    </Svg>
  );
}

function BlunderLabCover() {
  const squares = [];
  const blunder = { col: 2, row: 1 };
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = 344 + c * 140;
      const y = 136 + r * 140;
      const isBlunder = c === blunder.col && r === blunder.row;
      const dark = (r + c) % 2 === 1;
      squares.push(
        <rect
          key={`${r}-${c}`}
          x={x}
          y={y}
          width="130"
          height="130"
          rx="22"
          fill={isBlunder ? "#fec6c8" : dark ? "#ddcbf8" : "#f4f0fc"}
          stroke={isBlunder ? "#db2626" : "none"}
          strokeWidth={isBlunder ? 6 : 0}
          className={isBlunder ? "cover-shake" : undefined}
          style={isBlunder ? { transformOrigin: `${x + 65}px ${y + 65}px` } : undefined}
        />
      );
    }
  }
  return (
    <Svg label="Illustration of a pastel chessboard with one square highlighted red and marked with double question marks">
      <defs>
        <SoftShadow id="bl-sh" />
      </defs>
      <rect width="1248" height="832" fill="#fbf8fe" />
      <rect x="304" y="96" width="640" height="640" rx="48" fill="#ffffff" filter="url(#bl-sh)" />
      {squares}
      <text
        className="cover-blink"
        x="689"
        y="365"
        textAnchor="middle"
        fontSize="64"
        fontWeight="700"
        fill="#db2626"
        fontFamily="inherit"
      >
        ??
      </text>
    </Svg>
  );
}

const covers = {
  dealfinder: DealfinderCover,
  "benefit-finder": BenefitFinderCover,
  throughline: ThroughlineCover,
  takemeter: TakeMeterCover,
  "session-prep": SessionPrepCover,
  "blunder-lab": BlunderLabCover,
} as const;

export type CoverId = keyof typeof covers;

export function CoverArt({ id }: { id: CoverId }) {
  const Cover = covers[id];
  return <Cover />;
}
