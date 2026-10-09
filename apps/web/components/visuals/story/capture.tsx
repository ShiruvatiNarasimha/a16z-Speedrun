import { landing } from "@/content/landing";

const { sources, stream } = landing.how.visuals.capture;

// Chips are 32px tall with 12px gaps; their centers as a percentage of the column height.
const CHIP = 32;
const GAP = 12;
const total = sources.length * CHIP + (sources.length - 1) * GAP;
const centers = sources.map((_, i) => ((i * (CHIP + GAP) + CHIP / 2) / total) * 100);

export function CaptureVisual() {
  return (
    <div className="grid w-full grid-cols-[auto_minmax(32px,1fr)_auto] items-center">
      <ul className="flex flex-col gap-3">
        {sources.map((source) => (
          <li
            key={source}
            className="flex h-8 items-center rounded-full border border-hairline-strong bg-paper px-3 font-mono text-xs whitespace-nowrap text-fg"
          >
            {source}
          </li>
        ))}
      </ul>
      {/* The connectors take the chip column's height, never their own aspect ratio. */}
      <div className="relative self-stretch">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {centers.map((y) => (
            <path
              key={y}
              d={`M0 ${y} C 55 ${y}, 45 50, 100 50`}
              fill="none"
              className="stroke-line-strong"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-2 rounded-control bg-ink px-3.5 py-3 font-mono text-xs whitespace-nowrap text-paper">
        <span aria-hidden className="size-1.5 rounded-full bg-signal" />
        {stream}
      </div>
    </div>
  );
}
