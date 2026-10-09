"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import { createContext, useContext, type ComponentProps } from "react";
import { cn } from "../lib/cn";

type TabsVariant = "underline" | "segmented";

const VariantContext = createContext<TabsVariant>("underline");

export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root className={cn("flex flex-col gap-6", className)} {...props} />;
}

type TabsListProps = ComponentProps<typeof TabsPrimitive.List> & { variant?: TabsVariant };

export function TabsList({ variant = "underline", className, ...props }: TabsListProps) {
  return (
    <VariantContext.Provider value={variant}>
      <TabsPrimitive.List
        data-variant={variant}
        className={cn(
          variant === "underline" && "flex gap-6 overflow-x-auto border-b border-hairline",
          variant === "segmented" && "inline-flex w-fit gap-1 rounded-control border border-hairline p-1",
          className,
        )}
        {...props}
      />
    </VariantContext.Provider>
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = useContext(VariantContext);
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-fg-secondary",
        "transition-colors duration-(--dur-micro) ease-out hover:text-fg data-[state=active]:text-fg",
        "disabled:pointer-events-none disabled:opacity-50",
        variant === "underline" && [
          // The list scrolls horizontally on small screens, which would clip an outset focus ring.
          "relative h-11 rounded-[6px] font-sans text-[15px] font-medium focus-visible:-outline-offset-2",
          "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-signal after:opacity-0",
          "after:transition-opacity after:duration-(--dur-base) data-[state=active]:after:opacity-100",
        ],
        variant === "segmented" && [
          "h-8 rounded-[6px] px-3 font-mono text-[13px]",
          "hover:bg-fg/5 data-[state=active]:bg-fg/10",
        ],
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("rounded-control", className)} {...props} />;
}
