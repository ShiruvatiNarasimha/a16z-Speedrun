import { cn } from "@ledgerline/ui/lib/cn";
import { landing, type ReportCategory } from "@/content/landing";
import { Inline } from "@/lib/inline";

const { report } = landing;

export function ReportBars({ category }: { category: ReportCategory }) {
  const vendors = [...category.vendors].sort((a, b) => b.share - a.share);
  const max = Math.max(...vendors.map((vendor) => vendor.share));
  return (
    <div className="flex flex-col gap-5">
      <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.metricTitle}</h3>
      <ol className="flex flex-col gap-4">
        {vendors.map((vendor) => (
          <li key={vendor.name} className="grid grid-cols-[minmax(0,1fr)_48px] items-center gap-x-4 gap-y-2">
            <span className={cn("col-span-2 text-[15px]", vendor.you ? "font-semibold text-fg" : "text-fg-secondary")}>
              {vendor.name}
              {vendor.you ? ` ${report.youSuffix}` : null}
            </span>
            <span aria-hidden className="h-6">
              <span
                className={cn("block h-full rounded-r-[4px]", vendor.you ? "bg-signal" : "bg-data-grey/45")}
                style={{ width: `${(vendor.share / max) * 100}%` }}
              />
            </span>
            <span className="text-right font-mono text-sm text-fg tabular-nums">{vendor.share}%</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ReportReasons({ category }: { category: ReportCategory }) {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.skippedTitle}</h3>
        <ol className="flex flex-col divide-y divide-hairline border-y border-hairline">
          {category.reasons.map((reason) => (
            <li key={reason.text} className="flex items-baseline justify-between gap-6 py-3.5">
              <span className="text-[15px] leading-6 text-fg">
                <Inline text={reason.text} />
              </span>
              <span className="shrink-0 font-mono text-sm text-fg tabular-nums">
                {reason.pct}% <span className="text-fg-muted">{report.runsSuffix}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.fixTitle}</h3>
        <p className="type-body-l border-l-2 border-signal pl-4 text-fg">
          <Inline text={category.fix} />
        </p>
      </div>
    </div>
  );
}
