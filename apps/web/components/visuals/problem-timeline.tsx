"use client";

import { cn } from "@ledgerline/ui/lib/cn";
import { m, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { landing } from "@/content/landing";
import { Inline } from "@/lib/inline";
import { reveal, transition } from "@/lib/motion";
import { useMotionEnhanced } from "@/lib/use-in-view-once";

const { dashboard, timeline } = landing.problem;
const STEPS = timeline.steps.length;

// Scroll progress (0–1 across the 220vh track) at which each step switches on.
const STEP_AT = timeline.steps.map((_, i) => 0.06 + (i * 0.8) / (STEPS - 1));
const RAMP = 0.04;
const LOST_AT = STEP_AT[timeline.lostStep] ?? 0.66;
const BACK_AT = STEP_AT[timeline.lostStep + 1] ?? 0.82;

// Desktop scroll story (js:motion-safe:lg:*) only when scripts run and motion is welcome. Those classes
// size the track on first paint, so there is no layout shift when it hydrates.

function DashboardCard({ progress, enhanced }: { progress: MotionValue<number>; enhanced: boolean }) {
  const lost = useTransform(progress, [LOST_AT - RAMP, LOST_AT, BACK_AT - RAMP, BACK_AT], [0, 1, 1, 0]);
  const signup = useTransform(lost, (v) => 1 - v);
  return (
    <div data-surface="ink" className="flex flex-col gap-8 rounded-panel bg-surface p-8 text-fg-body lg:p-10">
      <p className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{dashboard.title}</p>
      <div className="grid gap-8 js:motion-safe:lg:gap-0">
        <m.div style={enhanced ? { opacity: signup } : undefined} className="flex flex-col gap-4 js:motion-safe:lg:[grid-area:1/1]">
          <p className="type-h2 text-fg">{dashboard.value}</p>
          <ul className="flex flex-wrap gap-x-2 font-mono text-[13px] leading-6 text-fg-secondary">
            {dashboard.metrics.map((metric, i) => (
              <li key={metric}>
                {metric}
                {i < dashboard.metrics.length - 1 ? <span aria-hidden> ·</span> : null}
              </li>
            ))}
          </ul>
        </m.div>
        {/* The beat. Static and reduced-motion views show it below; the scroll story crossfades it in place. */}
        <m.div
          style={enhanced ? { opacity: lost } : undefined}
          className={cn(
            "flex flex-col gap-2 border-t border-hairline pt-8",
            "js:motion-safe:lg:border-0 js:motion-safe:lg:pt-0 js:motion-safe:lg:opacity-0 js:motion-safe:lg:[grid-area:1/1]",
            "js:motion-safe:max-lg:hidden",
          )}
        >
          <p className="type-h2 text-accent">{dashboard.lost.value}</p>
          <p className="text-[15px] text-fg-secondary">{dashboard.lost.sub}</p>
        </m.div>
      </div>
    </div>
  );
}

function Step({
  text,
  index,
  progress,
  enhanced,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
  enhanced: boolean;
}) {
  const at = STEP_AT[index] ?? 0;
  const on = useTransform(progress, [at - RAMP, at], [0, 1]);
  const textOpacity = useTransform(on, [0, 1], [0.35, 1]);
  const lost = index === timeline.lostStep;
  return (
    <li {...reveal(0)} className="relative flex items-start gap-5 py-3.5">
      <span
        aria-hidden
        className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full border-2 border-line-strong bg-paper font-mono text-[11px] font-medium text-fg-muted"
      >
        {index + 1}
        {/* Fills as the step activates. */}
        <m.span
          style={enhanced ? { opacity: on } : undefined}
          className={cn(
            "absolute -inset-0.5 grid place-items-center rounded-full",
            lost ? "border-2 border-signal bg-paper text-signal-text" : "bg-ink text-paper",
          )}
        >
          {index + 1}
        </m.span>
      </span>
      <div className="flex flex-col gap-3">
        <m.span style={enhanced ? { opacity: textOpacity } : undefined} className={cn("type-body-l", lost ? "text-signal-text" : "text-fg")}>
          <Inline text={text} />
        </m.span>
        {lost ? <MobileBeat /> : null}
      </div>
    </li>
  );
}

/** Mobile has no sticky frame, so the dashboard's verdict flips right where the customer is lost. */
function MobileBeat() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 1 });
  return (
    <div
      ref={ref}
      aria-hidden
      data-surface="ink"
      className="hidden rounded-card bg-surface px-4 py-3 js:motion-safe:max-lg:block"
    >
      <p className="font-mono text-[11px] text-fg-secondary">{dashboard.title}</p>
      <div className="mt-1 grid">
        <m.p
          className="font-display text-xl font-semibold text-fg [grid-area:1/1]"
          animate={{ opacity: seen ? 0 : 1 }}
          transition={{ ...transition.reveal, delay: 0.4 }}
        >
          {dashboard.value}
        </m.p>
        <m.p
          className="font-display text-xl font-semibold text-accent [grid-area:1/1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: seen ? 1 : 0 }}
          transition={{ ...transition.reveal, delay: 0.4 }}
        >
          {dashboard.lost.value}
        </m.p>
      </div>
      <m.p
        className="mt-1 text-sm text-fg-secondary"
        initial={{ opacity: 0 }}
        animate={{ opacity: seen ? 1 : 0 }}
        transition={{ ...transition.reveal, delay: 0.7 }}
      >
        {dashboard.lost.sub}
      </m.p>
    </div>
  );
}

export function ProblemStory() {
  const track = useRef<HTMLDivElement>(null);
  const enhanced = useMotionEnhanced("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const line = useTransform(scrollYProgress, [STEP_AT[0] ?? 0, STEP_AT[STEPS - 1] ?? 1], [0, 1]);
  const signalLine = useTransform(scrollYProgress, [LOST_AT - RAMP, LOST_AT], [0, 1]);

  return (
    <div ref={track} data-problem-track className="relative js:motion-safe:lg:h-[220vh]">
      <div
        className={cn(
          "grid items-start gap-x-6 gap-y-12 lg:grid-cols-12",
          "js:motion-safe:lg:sticky js:motion-safe:lg:top-0 js:motion-safe:lg:h-screen js:motion-safe:lg:content-center",
        )}
      >
        <div className="lg:col-span-5">
          <DashboardCard progress={scrollYProgress} enhanced={enhanced} />
        </div>
        <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{timeline.title}</h3>
          <ol className="relative flex flex-col">
            <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-line" />
            <m.span
              aria-hidden
              style={enhanced ? { scaleY: line } : undefined}
              className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top bg-ink"
            />
            {/* From step 5 the line turns signal. */}
            <m.span
              aria-hidden
              style={enhanced ? { scaleY: line, opacity: signalLine } : undefined}
              className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top bg-signal opacity-0"
            />
            {timeline.steps.map((step, i) => (
              <Step key={step} text={step} index={i} progress={scrollYProgress} enhanced={enhanced} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
