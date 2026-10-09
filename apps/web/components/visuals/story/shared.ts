import { dur } from "@/lib/motion";

export type VisualState = "on" | "off";

/** Resets a visual to its start state only after the panel crossfade has hidden it. */
export const RESET = { duration: 0, delay: dur.base };
