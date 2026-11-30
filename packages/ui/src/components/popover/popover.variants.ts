import { cva, type VariantProps } from "class-variance-authority";

export const popoverContentVariants = cva(
  [
    "z-50 w-72 rounded-xl border border-border bg-surface p-4 text-surface-foreground shadow-raised",
    "origin-[var(--transform-origin)] transition-all duration-150",
    "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
    "focus-visible:outline-none",
  ],
  {
    variants: {
      size: {
        sm: "w-56 p-3",
        md: "w-72 p-4",
        lg: "w-80 p-5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type PopoverContentVariantProps = VariantProps<
  typeof popoverContentVariants
>;
