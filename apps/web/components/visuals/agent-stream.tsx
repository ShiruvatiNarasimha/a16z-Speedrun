import { Badge } from "@ledgerline/ui/badge";
import { cn } from "@ledgerline/ui/lib/cn";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ledgerline/ui/tabs";
import { landing, type StreamRow } from "@/content/landing";
import { formatInt, isErrorStatus } from "@/lib/format";
import { IllustrativeLabel } from "./illustrative-label";

const { panel } = landing.hero;

/** The newest rows first, as the live stream shows them. */
function initialRows(): StreamRow[] {
  return panel.rows.slice(0, panel.visibleRows).reverse();
}

function StatusPill({ status }: { status: string }) {
  return <Badge tone={isErrorStatus(status) ? "signal" : "neutral"}>{status}</Badge>;
}

const ROW_GRID = "sm:grid-cols-[64px_96px_52px_minmax(0,1fr)_auto]";

function Row({ row }: { row: StreamRow }) {
  return (
    <li
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 border-b border-hairline px-5 py-2.5 font-mono text-[13px] leading-5 sm:py-0 sm:h-11",
        ROW_GRID,
      )}
    >
      <span className="col-span-2 text-fg-muted sm:col-span-1">
        {row.time}
        <span className="text-fg sm:hidden"> · {row.agent}</span>
        <span className="sm:hidden"> · {row.surface}</span>
      </span>
      <span className="hidden truncate text-fg sm:block">{row.agent}</span>
      <span className="hidden text-fg-muted sm:block">{row.surface}</span>
      <span className="col-start-1 row-start-2 truncate text-fg sm:col-auto sm:row-auto">{row.action}</span>
      <span className="col-start-2 row-start-2 justify-self-end sm:col-auto sm:row-auto">
        <StatusPill status={row.status} />
      </span>
    </li>
  );
}

function Funnel() {
  const max = Math.max(...panel.funnel.map((step) => step.value));
  return (
    <div className="flex flex-col gap-5 px-5 pt-5 pb-6">
      <p className="font-mono text-xs text-fg-muted">{panel.funnelTitle}</p>
      <ol className="flex flex-col gap-4">
        {panel.funnel.map((step) => (
          <li key={step.label} className="grid grid-cols-[minmax(0,1fr)_56px] items-center gap-x-4 gap-y-1.5">
            <span className="col-span-2 text-sm text-fg-secondary">{step.label}</span>
            <span className="h-5" aria-hidden>
              <span
                className={cn(
                  "block h-full rounded-r-[4px]",
                  step.label === panel.funnelHighlight ? "bg-signal" : "bg-data-grey/70",
                )}
                style={{ width: `${(step.value / max) * 100}%` }}
              />
            </span>
            <span className="text-right font-mono text-[13px] text-fg tabular-nums">{formatInt(step.value)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AgentStream() {
  const rows = initialRows();
  return (
    <div
      data-surface="ink"
      role="group"
      aria-label={panel.ariaLabel}
      className="overflow-hidden rounded-panel border border-hairline bg-raised text-fg-body"
    >
      <Tabs defaultValue="stream" className="gap-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-hairline px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="size-1.5 rounded-full bg-signal" />
            <span className="text-sm font-medium text-fg">{panel.title}</span>
            <IllustrativeLabel className="ml-1" />
          </div>
          <TabsList variant="segmented" aria-label={panel.title}>
            <TabsTrigger value="stream">{panel.tabs.stream}</TabsTrigger>
            <TabsTrigger value="funnel">{panel.tabs.funnel}</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="stream" className="rounded-none">
          <div
            aria-hidden
            className={cn(
              "hidden h-9 items-center gap-x-3 border-b border-hairline px-5 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase sm:grid",
              ROW_GRID,
            )}
          >
            <span>{panel.columns.time}</span>
            <span>{panel.columns.agent}</span>
            <span>{panel.columns.surface}</span>
            <span>{panel.columns.action}</span>
            <span>{panel.columns.status}</span>
          </div>
          <ol aria-label={panel.title}>
            {rows.map((row) => (
              <Row key={`${row.time}-${row.status}`} row={row} />
            ))}
          </ol>
        </TabsContent>

        <TabsContent value="funnel" className="rounded-none">
          <Funnel />
        </TabsContent>
      </Tabs>

      <dl className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline">
        {panel.kpis.map((kpi) => (
          <div key={kpi.label} className="flex flex-col gap-1 px-5 py-4">
            <dt className="font-mono text-[11px] leading-4 text-fg-muted">{kpi.label}</dt>
            <dd className="font-display text-lg leading-6 font-semibold text-fg sm:text-xl">{kpi.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
