// The one place motion values live. Durations and easings come from @ledgerline/tokens,
// which tokens.css mirrors for the CSS-driven reveal.
import { motion as tokens } from "@ledgerline/tokens";
import type { CSSProperties } from "react";
import type { Transition } from "motion/react";

export const dur = tokens.dur;
export const ease = tokens.ease;
export const spring = tokens.spring;
export const stagger = tokens.stagger;

/** At most six items stagger; the rest share the last delay. */
export function staggerDelay(index: number, step: number = stagger) {
  return Math.min(index, tokens.maxStaggered - 1) * step;
}

export const transition = {
  micro: { duration: dur.micro, ease: ease.out },
  base: { duration: dur.base, ease: ease.out },
  reveal: { duration: dur.reveal, ease: ease.out },
  story: { duration: dur.story, ease: ease.out },
  layout: spring.layout,
  /** For resetting a visual to its start state while it is invisible. */
  instant: { duration: 0 },
} satisfies Record<string, Transition>;

/**
 * The standard reveal (y 16 → 0, opacity 0 → 1, once at 15% into the viewport), done in CSS so
 * it costs no JavaScript per element and degrades to visible content without scripts.
 * Spread onto a wrapper that has no transition utilities of its own.
 */
export function reveal(index = 0, options: { at?: "default" | "center"; slow?: boolean; fade?: boolean } = {}) {
  const style = { "--i": Math.min(index, tokens.maxStaggered - 1) } as CSSProperties;
  if (options.slow) (style as Record<string, string>)["--reveal-dur"] = "900ms";
  const kind = options.at === "center" ? "center" : options.fade ? "fade" : "";
  return { "data-reveal": kind, style };
}

/** For above-the-fold entrances that must not wait for hydration (the hero). CSS keyframes. */
export function heroReveal(index: number) {
  return { "data-hero-reveal": "", style: { "--i": index } as CSSProperties };
}
