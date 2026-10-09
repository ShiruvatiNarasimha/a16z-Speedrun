import { landing } from "@/content/landing";
import { PRCard } from "../pr-card";

const { metric, before, after } = landing.how.visuals.fix;

export function FixVisual() {
  return (
    <div className="flex w-full flex-col gap-6">
      <PRCard />
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between font-mono text-xs">
          <span className="text-fg-secondary">{metric}</span>
          <span className="text-fg tabular-nums">
            <span className="text-fg-muted">{before}% →</span> {after}%
          </span>
        </div>
        <div className="relative h-6">
          <span className="absolute inset-y-0 left-0 rounded-r-[4px] bg-signal" style={{ width: `${after}%` }} />
          {/* Where the rate stood before the fix. */}
          <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${before}%` }} />
        </div>
      </div>
    </div>
  );
}
