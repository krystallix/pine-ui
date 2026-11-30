import { cva, type VariantProps } from "class-variance-authority";

export const tooltipContentVariants = cva(
  [
    "z-50 rounded-md px-2.5 py-1 text-xs font-medium shadow-raised",
    "origin-[var(--transform-origin)] transition-all duration-150",
    "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        surface: "border border-border bg-surface text-surface-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type TooltipContentVariantProps = VariantProps<
  typeof tooltipContentVariants
>;
