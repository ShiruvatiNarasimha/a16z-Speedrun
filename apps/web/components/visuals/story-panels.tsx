import type { ComponentType } from "react";
import { landing } from "@/content/landing";
import { IllustrativeLabel } from "./illustrative-label";
import { LabGrid } from "./lab-grid";
import { CaptureVisual } from "./story/capture";
import { ClustersVisual } from "./story/clusters";
import { FixVisual } from "./story/fix";
import { IdentifyVisual } from "./story/identify";
import { JourneyVisual } from "./story/journey";

type Step = (typeof landing.how.steps)[number];

const VISUALS: Record<Step["key"], ComponentType> = {
  capture: CaptureVisual,
  identify: IdentifyVisual,
  journey: JourneyVisual,
  lab: LabGrid,
  diagnose: ClustersVisual,
  fix: FixVisual,
};

/** One How-it-works visual in its panel frame. The panel speaks its point through aria-label. */
export function StoryPanel({ step }: { step: Step }) {
  const Visual = VISUALS[step.key];
  return (
    <div role="img" aria-label={step.visualLabel} className="flex flex-col gap-6 rounded-panel border border-hairline bg-raised p-5 sm:p-8">
      <div className="flex items-center justify-between font-mono text-xs text-fg-muted">
        <span>
          {step.n} · {step.title}
        </span>
        <IllustrativeLabel />
      </div>
      <div className="flex min-h-[240px] items-center">
        <Visual />
      </div>
    </div>
  );
}
