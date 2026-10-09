"use client";

import { ToggleGroup } from "radix-ui";
import { cn } from "../lib/cn";

type Option<T extends string> = { value: T; label: string };

type SegmentedToggleProps<T extends string> = {
  value: T;
  onValueChange: (value: T) => void;
  options: readonly Option<T>[];
  /** Accessible name for the group, e.g. "Page view". */
  label: string;
  className?: string;
};

/** A two-or-more option switch that always has exactly one option selected. */
export function SegmentedToggle<T extends string>({
  value,
  onValueChange,
  options,
  label,
  className,
}: SegmentedToggleProps<T>) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      // Radix emits "" when the active item is pressed again; keep the current value instead.
      onValueChange={(next) => {
        if (next) onValueChange(next as T);
      }}
      aria-label={label}
      className={cn("inline-flex items-center gap-0.5 rounded-control border border-hairline p-0.5", className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className={cn(
            "h-7 rounded-[8px] px-2.5 font-mono text-xs text-fg-secondary",
            "transition-colors duration-(--dur-micro) ease-out hover:text-fg",
            "data-[state=on]:bg-fg data-[state=on]:text-surface",
          )}
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
