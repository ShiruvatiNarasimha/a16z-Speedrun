"use client";

import { m } from "motion/react";
import { useRef } from "react";
import { landing } from "@/content/landing";
import { formatPct } from "@/lib/format";
import { dur, ease } from "@/lib/motion";
import { useInViewOnce, type EntranceStage } from "@/lib/use-in-view-once";
import { AnimatedNumber } from "../motion/animated-number";
import { SourceRef } from "../source-ref";

const { chart } = landing.shift;

// Rows are 48px so the 8px dash pattern of the threshold line joins seamlessly between rows.
const ROW_H = 48;
const GRID = [0, 25, 75, 100];
const ROW_STAGGER = 0.07;

function Track({ start, end, row, stage }: { start: number; end: number; row: number; stage: EntranceStage }) {
  // Every August dot starts at its February value and travels to August; the line grows with it.
  const x = stage === "armed" ? `${start}%` : `${end}%`;
  const motion =
    stage === "play" ? { duration: dur.story, ease: ease.out, delay: row * ROW_STAGGER } : { duration: 0 };
  return (
    <svg className="block h-12 w-full overflow-visible" aria-hidden>
      {GRID.map((g) => (
        <line key={g} x1={`${g}%`} x2={`${g}%`} y1={0} y2={ROW_H} className="stroke-line" strokeWidth={1} />
      ))}
      <line
        x1={`${chart.threshold.value}%`}
        x2={`${chart.threshold.value}%`}
        y1={0}
        y2={ROW_H}
        className="stroke-muted"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <m.line
        x1={`${start}%`}
        y1={ROW_H / 2}
        y2={ROW_H / 2}
        initial={false}
        animate={{ x2: x }}
        transition={motion}
        className="stroke-line-strong"
        strokeWidth={2}
      />
      {/* February: data-grey with a 1px muted outline so the mark clears 3:1 on paper. */}
      <circle cx={`${start}%`} cy={ROW_H / 2} r={4.5} className="fill-data-grey stroke-muted" strokeWidth={1} />
      {/* August: signal with a 2px paper ring. */}
      <m.circle
        cy={ROW_H / 2}
        r={7}
        initial={false}
        animate={{ cx: x }}
        transition={motion}
        className="fill-signal stroke-paper"
        strokeWidth={2}
      />
    </svg>
  );
}

export function ShiftChart() {
  const plot = useRef<HTMLDivElement>(null);
  const stage = useInViewOnce(plot);

  return (
    <figure aria-labelledby="shift-chart-title" className="flex flex-col gap-8">
      <figcaption className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h3 id="shift-chart-title" className="type-h3 max-w-[28ch] text-fg">
          {chart.title}
        </h3>
        <ul className="flex shrink-0 items-center gap-5 font-mono text-xs text-fg-secondary">
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 rounded-full border border-muted bg-data-grey" />
            {chart.legend.start}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-full bg-signal" />
            {chart.legend.end}
          </li>
        </ul>
      </figcaption>

      <div
        ref={plot}
        aria-hidden
        className="grid grid-cols-[minmax(0,1fr)_56px] gap-x-4 md:grid-cols-[220px_minmax(0,1fr)_56px] md:gap-x-6"
      >
        {/* Threshold label, aligned to the 50% line of the track column. */}
        <div className="hidden md:block" />
        <div className="relative h-7">
          <span
            className="absolute bottom-1 -translate-x-1/2 font-mono text-[11px] whitespace-nowrap text-fg-muted"
            style={{ left: `${chart.threshold.value}%` }}
          >
            {chart.threshold.label}
          </span>
        </div>
        <div />

        {chart.rows.map((row, i) => (
          <div key={row.industry} className="contents">
            <p className="col-span-2 pt-3 text-sm text-fg-body md:col-span-1 md:flex md:h-12 md:items-center md:pt-0">
              {row.industry}
            </p>
            <Track start={row.start} end={row.end} row={i} stage={stage} />
            <p className="flex h-12 items-center justify-end font-mono text-sm text-fg tabular-nums">
              <AnimatedNumber
                value={row.end}
                from={row.start}
                decimals={Number.isInteger(row.end) ? 0 : 1}
                suffix="%"
                mode={stage === "static" ? "on" : stage === "armed" ? "off" : "on"}
                delay={i * ROW_STAGGER}
              />
            </p>
          </div>
        ))}

        {/* Axis */}
        <div className="hidden md:block" />
        <div className="relative h-6 border-t border-line-strong">
          {chart.ticks.map((tick) => (
            <span
              key={tick}
              className="absolute top-1.5 font-mono text-[11px] text-fg-muted tabular-nums"
              style={{
                left: `${tick}%`,
                transform: tick === 0 ? "none" : tick === 100 ? "translateX(-100%)" : "translateX(-50%)",
              }}
            >
              {tick}%
            </span>
          ))}
        </div>
        <div />
      </div>

      {/* Tables ignore sr-only sizing, so a wrapper does the hiding. */}
      <div className="sr-only">
        <table>
          <caption>{chart.table.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{chart.table.industry}</th>
              <th scope="col">{chart.table.start}</th>
              <th scope="col">{chart.table.end}</th>
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((row) => (
              <tr key={row.industry}>
                <th scope="row">{row.industry}</th>
                <td>{formatPct(row.start)}</td>
                <td>{formatPct(row.end)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-xs leading-5 text-fg-muted">
        {chart.sourceLine}
        <SourceRef id={chart.source} />
      </p>
    </figure>
  );
}
