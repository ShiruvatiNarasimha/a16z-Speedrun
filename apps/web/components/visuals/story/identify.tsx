import { Badge } from "@ledgerline/ui/badge";
import { landing } from "@/content/landing";

const { row, fields, confidenceLabel, confidence } = landing.how.visuals.identify;

export function IdentifyVisual() {
  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center gap-3 rounded-control border border-hairline bg-paper px-4 py-2.5 font-mono text-[13px]">
        <span className="hidden text-fg-muted sm:inline">{row.time}</span>
        <span className="text-fg">{row.agent}</span>
        <span className="min-w-0 flex-1 truncate text-fg-secondary">{row.action}</span>
        <Badge>{row.status}</Badge>
      </div>
      <span aria-hidden className="ml-8 h-6 w-px bg-line-strong" />
      <div className="rounded-card border border-hairline-strong bg-card p-5">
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
            <span className="block h-full rounded-full bg-ink" style={{ width: `${confidence * 100}%` }} />
          </span>
          <span className="font-mono text-sm text-fg tabular-nums">{confidence.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
