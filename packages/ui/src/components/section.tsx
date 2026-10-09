import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export type SectionTheme = "paper" | "ink" | "signal";

type SectionProps = ComponentProps<"section"> & {
  theme?: SectionTheme;
  /** "default" applies the page rhythm: 88px mobile, 120px tablet, 160px desktop. */
  rhythm?: "default" | "none";
};

export function Section({ theme = "paper", rhythm = "default", className, ...props }: SectionProps) {
  return (
    <section
      data-surface={theme}
      className={cn("bg-surface text-fg-body", rhythm === "default" && "py-22 md:py-30 lg:py-40", className)}
      {...props}
    />
  );
}
