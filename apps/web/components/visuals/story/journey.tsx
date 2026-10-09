"use client";

import { m } from "motion/react";
import { landing } from "@/content/landing";
import { dur, ease } from "@/lib/motion";
import { RESET, type VisualState } from "./shared";

const { events, paid, revenue } = landing.how.visuals.journey;
const STEP_S = 0.15;

export function JourneyVisual({ state }: { state: VisualState }) {
  const steps = [...events, paid];
  return (
    <m.div initial={false} animate={state} className="flex w-full flex-col gap-8">
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {/* Events connect into one path that ends at the paid account. */}
        <m.span
          aria-hidden
          className="absolute top-2.75 right-[10%] left-[10%] h-0.5 origin-left bg-ink/25"
          variants={{
            off: { scaleX: 0, transition: RESET },
            on: { scaleX: 1, transition: { duration: STEP_S * steps.length, ease: ease.inOut } },
          }}
        />
        {steps.map((step, i) => {
          const isPaid = i === steps.length - 1;
          return (
            <m.li
              key={step}
              className="relative flex flex-col items-center gap-3 text-center"
              variants={{
                off: { opacity: 0, y: 4, transition: RESET },
                on: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out, delay: i * STEP_S } },
              }}
            >
              {isPaid ? (
                <span aria-hidden className="size-6 rounded-full border-4 border-card bg-signal outline-2 outline-signal" />
              ) : (
                <span aria-hidden className="size-6 rounded-full border-2 border-ink bg-card" />
              )}
              <span className={isPaid ? "text-sm font-semibold text-fg" : "text-xs text-fg-secondary sm:text-sm"}>{step}</span>
            </m.li>
          );
        })}
      </ol>
      <m.div
        className="flex justify-end"
        variants={{
          off: { opacity: 0, y: 6, transition: RESET },
          on: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out, delay: steps.length * STEP_S + 0.1 } },
        }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-signal px-3 py-1 font-mono text-xs text-fg">
          {revenue}
        </span>
      </m.div>
    </m.div>
  );
}
