"use client";

import { cn } from "@ledgerline/ui/lib/cn";
import { m } from "motion/react";
import { landing } from "@/content/landing";
import { dur, ease } from "@/lib/motion";
import { RESET, type VisualState } from "./shared";

const { clusters } = landing.how.visuals.diagnose;

const W = 600;
const H = 280;
const SPACING = 9;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const CENTERS_X = [130, 330, 500];
const CENTER_Y = 105;

function radius(pct: number) {
  return SPACING * Math.sqrt(pct) + 6;
}

/** A deterministic 0–1 value per dot, so the scatter is the same on every render. */
function hash(a: number, b: number) {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Final positions are packed with a phyllotaxis spiral; start positions are scattered. */
const clusterDots = clusters.map((cluster, c) =>
  Array.from({ length: cluster.pct }, (_, k) => {
    const r = SPACING * Math.sqrt(k + 0.5);
    const theta = k * GOLDEN_ANGLE;
    return {
      x: (CENTERS_X[c] ?? 0) + r * Math.cos(theta),
      y: CENTER_Y + r * Math.sin(theta),
      sx: 24 + hash(c, k) * (W - 48),
      sy: 16 + hash(k, c + 7) * (CENTER_Y * 2 - 32),
    };
  }),
);

// All labels share one baseline under the largest cluster.
const LABEL_TOP = ((CENTER_Y + Math.max(...clusters.map((cluster) => radius(cluster.pct))) + 14) / H) * 100;
const LABEL_DELAY = dur.story + 0.15;

export function ClustersVisual({ state }: { state: VisualState }) {
  return (
    <m.div initial={false} animate={state} className="flex w-full flex-col gap-4">
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
          {clusterDots.map((dots, c) =>
            dots.map((dot, k) => (
              <m.circle
                key={`${c}-${k}`}
                r={4}
                className={c === 0 ? "fill-signal" : "fill-data-grey"}
                variants={{
                  off: { cx: dot.sx, cy: dot.sy, transition: RESET },
                  on: { cx: dot.x, cy: dot.y, transition: { duration: dur.story, ease: ease.inOut, delay: hash(k, c) * 0.15 } },
                }}
              />
            )),
          )}
        </svg>
        {clusters.map((cluster, c) => (
          <m.span
            key={cluster.label}
            className={cn(
              "absolute hidden -translate-x-1/2 flex-col items-center text-center font-mono text-xs leading-5 whitespace-nowrap sm:flex",
              c === 0 ? "font-medium text-fg" : "text-fg-secondary",
            )}
            style={{ left: `${((CENTERS_X[c] ?? 0) / W) * 100}%`, top: `${LABEL_TOP}%` }}
            variants={{
              off: { opacity: 0, transition: RESET },
              on: { opacity: 1, transition: { duration: dur.base, delay: LABEL_DELAY } },
            }}
          >
            <span>{cluster.label}</span>
            <span className="tabular-nums">{cluster.pct}%</span>
          </m.span>
        ))}
      </div>
      <ul className="flex flex-col gap-1.5 font-mono text-xs sm:hidden">
        {clusters.map((cluster, c) => (
          <li key={cluster.label} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-full", c === 0 ? "bg-signal" : "bg-data-grey")} />
            <span className={c === 0 ? "font-medium text-fg" : "text-fg-secondary"}>
              {cluster.label} · {cluster.pct}%
            </span>
          </li>
        ))}
      </ul>
    </m.div>
  );
}
