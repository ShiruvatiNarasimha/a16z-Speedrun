import { landing } from "@/content/landing";
import { formatPct } from "@/lib/format";
import { SourceRef } from "../source-ref";

const { chart } = landing.shift;

// Rows are 48px so the 8px dash pattern of the threshold line joins seamlessly between rows.
const ROW_H = 48;
const GRID = [0, 25, 75, 100];

function Track({ start, end }: { start: number; end: number }) {
  return (
    <svg className="block h-12 w-full overflow-visible" aria-hidden>
      {GRID.map((x) => (
        <line key={x} x1={`${x}%`} x2={`${x}%`} y1={0} y2={ROW_H} className="stroke-line" strokeWidth={1} />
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
      <line x1={`${start}%`} x2={`${end}%`} y1={ROW_H / 2} y2={ROW_H / 2} className="stroke-line-strong" strokeWidth={2} />
      {/* February: data-grey with a 1px muted outline so the mark clears 3:1 on paper. */}
      <circle cx={`${start}%`} cy={ROW_H / 2} r={4.5} className="fill-data-grey stroke-muted" strokeWidth={1} />
      {/* August: signal with a 2px paper ring. */}
      <circle cx={`${end}%`} cy={ROW_H / 2} r={7} className="fill-signal stroke-paper" strokeWidth={2} />
    </svg>
  );
}

export function ShiftChart() {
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

      <div aria-hidden className="grid grid-cols-[minmax(0,1fr)_56px] gap-x-4 md:grid-cols-[220px_minmax(0,1fr)_56px] md:gap-x-6">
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

        {chart.rows.map((row) => (
          <div key={row.industry} className="contents">
            <p className="col-span-2 pt-3 text-sm text-fg-body md:col-span-1 md:flex md:h-12 md:items-center md:pt-0">
              {row.industry}
            </p>
            <Track start={row.start} end={row.end} />
            <p className="flex h-12 items-center justify-end font-mono text-sm text-fg tabular-nums">{formatPct(row.end)}</p>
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
