"use client";

import { Badge } from "@ledgerline/ui/badge";
import { m } from "motion/react";
import { landing } from "@/content/landing";
import { dur, ease } from "@/lib/motion";
import { AnimatedNumber } from "../../motion/animated-number";
import { RESET, type VisualState } from "./shared";

const { row, fields, confidenceLabel, confidence } = landing.how.visuals.identify;

export function IdentifyVisual({ state }: { state: VisualState }) {
  return (
    <m.div initial={false} animate={state} className="flex w-full flex-col">
      <div className="flex items-center gap-3 rounded-control border border-hairline bg-paper px-4 py-2.5 font-mono text-[13px]">
        <span className="hidden text-fg-muted sm:inline">{row.time}</span>
        <span className="text-fg">{row.agent}</span>
        <span className="min-w-0 flex-1 truncate text-fg-secondary">{row.action}</span>
        <Badge>{row.status}</Badge>
      </div>
      <m.span
        aria-hidden
        className="ml-8 h-6 w-px origin-top bg-line-strong"
        variants={{ off: { scaleY: 0, transition: RESET }, on: { scaleY: 1, transition: { duration: 0.25, delay: 0.1 } } }}
      />
      {/* The row expands into an identity card. */}
      <m.div
        className="origin-top rounded-card border border-hairline-strong bg-card p-5"
        variants={{
          off: { opacity: 0, y: -6, scaleY: 0.96, transition: RESET },
          on: { opacity: 1, y: 0, scaleY: 1, transition: { duration: dur.base, ease: ease.out, delay: 0.3 } },
        }}
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
          {fields.map((field) => (
            <div key={field.label} className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] text-fg-muted">{field.label}</dt>
              <dd className="font-mono text-sm text-fg">{field.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex items-center gap-4 border-t border-hairline pt-4">
          <span className="font-mono text-[11px] text-fg-muted">{confidenceLabel}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <m.span
              className="block h-full origin-left rounded-full bg-ink"
              style={{ width: `${confidence * 100}%` }}
              variants={{
                off: { scaleX: 0, transition: RESET },
                on: { scaleX: 1, transition: { duration: dur.story, ease: ease.out, delay: 0.55 } },
              }}
            />
          </span>
          <AnimatedNumber
            value={confidence}
            decimals={2}
            mode={state}
            delay={0.55}
            className="font-mono text-sm text-fg tabular-nums"
          />
        </div>
      </m.div>
    </m.div>
  );
}
