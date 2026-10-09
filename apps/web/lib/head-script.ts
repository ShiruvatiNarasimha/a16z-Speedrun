import { announcementScript } from "./announcement";

/**
 * Runs in <head> before first paint:
 * 1. Marks the page as scripted, so reveal styles may hide content that will animate in.
 * 2. Hides the announcement bar if it was dismissed earlier, without layout shift.
 */
export const headScript = `document.documentElement.classList.add("js");${announcementScript}`;
