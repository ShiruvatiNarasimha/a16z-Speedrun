import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";

// Only the display weight is preloaded: it paints the H1, which is the LCP element.
export const display = Space_Grotesk({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
  variable: "--font-space-grotesk",
});

// One variable file covers 400 (text), 500 (controls) and 600 (emphasis).
export const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-sans",
  preload: false,
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
  preload: false,
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
