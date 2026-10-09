import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-sans font-medium whitespace-nowrap select-none",
    "transition-[translate,background-color,border-color,color] duration-(--dur-micro) ease-out",
    "motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-signal text-ink hover:bg-[color-mix(in_oklab,var(--color-signal),var(--color-paper)_14%)]",
          // A half-transparent signal turns muddy on ink, so disabled primaries go neutral instead.
          "disabled:bg-hairline-strong disabled:text-fg-muted disabled:opacity-100",
          "aria-disabled:bg-hairline-strong aria-disabled:text-fg-muted aria-disabled:opacity-100",
        ],
        secondary: "border border-hairline-strong text-fg hover:border-fg/40 hover:bg-fg/5",
        ghost: "text-fg hover:bg-fg/5",
      },
      size: {
        md: "h-10 px-4 text-[15px]",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (usually a link) with button styles. */
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
