"use client";

import { cn } from "@ledgerline/ui/lib/cn";
import { X } from "lucide-react";
import { m } from "motion/react";
import { landing } from "@/content/landing";
import { RESET, type VisualState } from "./story/shared";

const { agents, tasks, results, legend } = landing.how.visuals.lab;

// Cells fill in a left-to-right sweep, one task column after another.
const cellDelay = (agent: number, task: number) => task * 0.07 + agent * 0.02;

export function LabGrid({ state }: { state: VisualState }) {
  return (
    <m.div initial={false} animate={state} className="flex w-full flex-col gap-5">
      <div
        className="grid items-center gap-1.5"
        style={{ gridTemplateColumns: `minmax(84px, auto) repeat(${tasks.length}, minmax(0, 1fr))` }}
      >
        <span />
        {tasks.map((task, t) => (
          <span key={task} className="truncate text-center font-mono text-[10px] text-fg-muted md:text-[11px]">
            <span className="md:hidden">{t + 1}</span>
            <span className="hidden md:inline">{task}</span>
          </span>
        ))}
        {agents.map((agent, a) => (
          <div key={agent} className="contents">
            <span className="truncate pr-2 font-mono text-xs text-fg">{agent}</span>
            {tasks.map((task, t) => {
              const pass = results[a]?.[t] ?? true;
              return (
                <span key={task} className="relative h-7 rounded-[4px] border border-hairline">
                  <m.span
                    className={cn(
                      "absolute -inset-px grid place-items-center rounded-[4px]",
                      pass ? "bg-data-grey/55" : "bg-signal",
                    )}
                    variants={{
                      off: { opacity: 0, transition: RESET },
                      on: { opacity: 1, transition: { duration: 0.2, delay: cellDelay(a, t) } },
                    }}
                  >
                    {pass ? null : <X aria-hidden strokeWidth={2} className="size-3 text-ink" />}
                  </m.span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-secondary">
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-4 rounded-[3px] bg-data-grey/55" />
          {legend.pass}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-4 rounded-[3px] bg-signal" />
          {legend.fail}
        </span>
        <span className="text-fg-muted md:hidden">{tasks.map((task, t) => `${t + 1} ${task}`).join(" · ")}</span>
      </div>
    </m.div>
  );
}
