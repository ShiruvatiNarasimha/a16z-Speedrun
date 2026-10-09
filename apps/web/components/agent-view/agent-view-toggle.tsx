"use client";

import { SegmentedToggle } from "@ledgerline/ui/segmented-toggle";
import { landing } from "@/content/landing";
import { useAgentView, type View } from "./agent-view-context";

const { agentView } = landing.nav;

export function AgentViewToggle() {
  const { view, setView } = useAgentView();
  return (
    <SegmentedToggle<View>
      label={agentView.label}
      value={view}
      onValueChange={setView}
      options={agentView.options}
    />
  );
}

/** The footer's "Try Agent View ↑": switches the view and returns to the top. */
export function TryAgentView({ text, className }: { text: string; className?: string }) {
  const { setView } = useAgentView();
  return (
    <button type="button" className={className} onClick={() => setView("agent")}>
      {text}
    </button>
  );
}
