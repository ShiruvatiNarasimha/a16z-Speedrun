import { cn } from "@ledgerline/ui/lib/cn";
import { landing } from "@/content/landing";
import { Inline } from "@/lib/inline";

const { dashboard, timeline } = landing.problem;

export function DashboardCard() {
  return (
    <div data-surface="ink" className="flex flex-col gap-8 rounded-panel bg-surface p-8 text-fg-body lg:p-10">
      <p className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{dashboard.title}</p>
      <div className="flex flex-col gap-4">
        <p className="type-h2 text-fg">{dashboard.value}</p>
        <ul className="flex flex-wrap gap-x-2 font-mono text-[13px] leading-6 text-fg-secondary">
          {dashboard.metrics.map((metric, i) => (
            <li key={metric}>
              {metric}
              {i < dashboard.metrics.length - 1 ? <span aria-hidden> ·</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2 border-t border-hairline pt-8">
        <p className="type-h2 text-accent">{dashboard.lost.value}</p>
        <p className="text-[15px] text-fg-secondary">{dashboard.lost.sub}</p>
      </div>
    </div>
  );
}

export function ProblemTimeline() {
  return (
    <div className="flex flex-col gap-8">
      <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{timeline.title}</h3>
      <ol className="relative flex flex-col">
        {/* Progress line, fully drawn in the static state. */}
        <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-ink" />
        {timeline.steps.map((step, i) => {
          const lost = i === timeline.lostStep;
          return (
            <li key={step} className="relative flex items-start gap-5 py-3.5">
              <span
                aria-hidden
                className={cn(
                  "relative z-10 grid size-6 shrink-0 place-items-center rounded-full font-mono text-[11px] font-medium",
                  lost ? "border-2 border-signal bg-paper text-signal-text" : "bg-ink text-paper",
                )}
              >
                {i + 1}
              </span>
              <span className={cn("type-body-l", lost ? "text-signal-text" : "text-fg")}>
                <Inline text={step} />
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
