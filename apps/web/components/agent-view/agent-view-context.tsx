"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { landing, type SectionId } from "@/content/landing";

export type View = "human" | "agent";

type AgentViewContextValue = {
  view: View;
  setView: (view: View) => void;
  /** How many times the view has switched; 0 on first render. */
  switches: number;
};

const AgentViewContext = createContext<AgentViewContextValue | null>(null);

export function useAgentView() {
  const value = useContext(AgentViewContext);
  if (!value) throw new Error("useAgentView must be used inside AgentViewProvider");
  return value;
}

const NAV_OFFSET = 100;

/** The section (human view) or Markdown section (agent view) currently at the top of the screen. */
function sectionAtTop(view: View): SectionId | null {
  const selector = view === "human" ? "main section[id], footer[id]" : "[data-md-section]";
  let current: SectionId | null = null;
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    if (el.getBoundingClientRect().top > NAV_OFFSET) break;
    current = (view === "human" ? el.id : el.dataset.mdSection) as SectionId;
  }
  return current;
}

function scrollToSection(view: View, id: SectionId | null) {
  const target = id ? document.getElementById(view === "human" ? id : `md-${id}`) : null;
  if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

function syncUrl(view: View) {
  const url = new URL(window.location.href);
  if (url.pathname === "/agent-view") url.pathname = "/";
  if (view === "agent") url.searchParams.set("view", "agent");
  else url.searchParams.delete("view");
  window.history.replaceState(window.history.state, "", url);
}

export function AgentViewProvider({ initialView, children }: { initialView: View; children: ReactNode }) {
  const [view, setViewState] = useState<View>(initialView);
  const [announcement, setAnnouncement] = useState("");
  const [switches, setSwitches] = useState(0);

  const setView = useCallback(
    (next: View) => {
      if (next === view) return;
      const anchor = sectionAtTop(view);
      const root = document.documentElement;
      const apply = (scanline: boolean) => {
        // Set inside the update so only the new snapshot has the scanline.
        if (scanline) root.dataset.agentTransition = "";
        flushSync(() => {
          setViewState(next);
          setSwitches((n) => n + 1);
        });
        scrollToSection(next, anchor);
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced && typeof document.startViewTransition === "function") {
        // A 350ms crossfade with one signal scanline sweeping down (see globals.css).
        const transition = document.startViewTransition(() => apply(true));
        void transition.finished.finally(() => delete root.dataset.agentTransition);
      } else {
        apply(false);
      }

      syncUrl(next);
      setAnnouncement(next === "agent" ? landing.agentView.announceAgent : landing.agentView.announceHuman);
    },
    [view],
  );

  return (
    <AgentViewContext.Provider value={{ view, setView, switches }}>
      {children}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </AgentViewContext.Provider>
  );
}
