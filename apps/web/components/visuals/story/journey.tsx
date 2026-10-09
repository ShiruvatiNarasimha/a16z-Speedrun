import { landing } from "@/content/landing";

const { events, paid, revenue } = landing.how.visuals.journey;

export function JourneyVisual() {
  const steps = [...events, paid];
  return (
    <div className="flex w-full flex-col gap-8">
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        <span aria-hidden className="absolute top-[11px] right-[10%] left-[10%] h-0.5 bg-ink/25" />
        {steps.map((step, i) => {
          const isPaid = i === steps.length - 1;
          return (
            <li key={step} className="relative flex flex-col items-center gap-3 text-center">
              {isPaid ? (
                <span aria-hidden className="size-6 rounded-full border-4 border-card bg-signal outline-2 outline-signal" />
              ) : (
                <span aria-hidden className="size-6 rounded-full border-2 border-ink bg-card" />
              )}
              <span className={isPaid ? "text-sm font-semibold text-fg" : "text-xs text-fg-secondary sm:text-sm"}>{step}</span>
            </li>
          );
        })}
      </ol>
      <div className="flex justify-end">
        <span className="inline-flex items-center gap-2 rounded-full border border-signal px-3 py-1 font-mono text-xs text-fg">
          {revenue}
        </span>
      </div>
    </div>
  );
}
