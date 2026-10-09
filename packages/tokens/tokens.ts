// Raw token values for code that can't read CSS variables: SVG charts, Shiki themes, OG images
// and Motion. tokens.css is the source of truth for styling. Keep the two in sync.

export const color = {
  ink: "#0F1A24",
  ink2: "#1E2A36",
  paper: "#F6F4EF",
  card: "#FFFDF9",
  line: "#E2DED5",
  lineStrong: "#CFC9BE",
  body: "#4A5563",
  muted: "#5F6672",
  dataGrey: "#B8B3A8",
  signal: "#D9622B",
  signalText: "#B54E1D",
  signalOnInk: "#F08A4B",
  mist: "#B9C4CF",
  lineOnInk: "rgba(246,244,239,0.12)",
} as const;

export const radius = {
  control: 10,
  card: 16,
  panel: 24,
} as const;

export type CubicBezier = [number, number, number, number];

// Motion values in seconds, the unit Motion expects.
export const motion = {
  dur: {
    micro: 0.15,
    base: 0.3,
    reveal: 0.6,
    story: 0.8,
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as CubicBezier,
    inOut: [0.65, 0, 0.35, 1] as CubicBezier,
  },
  spring: {
    layout: { type: "spring", stiffness: 400, damping: 40 } as const,
  },
  stagger: 0.06,
  maxStaggered: 6,
} as const;
