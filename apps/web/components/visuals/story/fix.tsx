"use client";

import { m } from "motion/react";
import { landing } from "@/content/landing";
import { dur, ease } from "@/lib/motion";
import { AnimatedNumber } from "../../motion/animated-number";
import { PRCard } from "../pr-card";
import { RESET, type VisualState } from "./shared";

const { metric, before, after } = landing.how.visuals.fix;
const LIFT_DELAY = 0.55;

export function FixVisual({ state }: { state: VisualState }) {
  return (
    <m.div initial={false} animate={state} className="flex w-full flex-col gap-6">
      <m.div
        variants={{
          off: { opacity: 0, y: 8, transition: RESET },
          on: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out } },
        }}
      >
        <PRCard />
      </m.div>
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between font-mono text-xs">
          <span className="text-fg-secondary">{metric}</span>
          <span className="text-fg tabular-nums">
            <span className="text-fg-muted">{before}% →</span>{" "}
            <AnimatedNumber value={after} from={before} suffix="%" mode={state} delay={LIFT_DELAY} />
          </span>
        </div>
        <div className="relative h-6">
          {/* The lab rerun lifts the success rate from before to after. */}
          <m.span
            className="absolute inset-y-0 left-0 origin-left rounded-r-[4px] bg-signal"
            style={{ width: `${after}%` }}
            variants={{
              off: { scaleX: before / after, transition: RESET },
              on: { scaleX: 1, transition: { duration: dur.story, ease: ease.out, delay: LIFT_DELAY } },
            }}
          />
          <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${before}%` }} />
        </div>
      </div>
    </m.div>
  );
}
