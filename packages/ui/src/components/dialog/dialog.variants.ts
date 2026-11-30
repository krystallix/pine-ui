import { cva, type VariantProps } from "class-variance-authority";

export const dialogBackdropVariants = cva(
  [
    "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm",
    "transition-opacity duration-150",
    "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
  ],
);

export const dialogContentVariants = cva(
  [
    "relative z-50 grid w-full gap-4 rounded-xl border border-border bg-surface p-5 text-surface-foreground shadow-overlay",
    "transition-all duration-150",
    "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
    "focus-visible:outline-none",
  ],
  {
    variants: {
      size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type DialogContentVariantProps = VariantProps<
  typeof dialogContentVariants
>;
