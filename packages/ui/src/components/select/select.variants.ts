import { cva, type VariantProps } from "class-variance-authority";

export const selectTriggerVariants = cva(
  [
    "inline-flex w-full items-center justify-between gap-2 rounded-xl border border-input bg-muted text-foreground",
    "transition-colors duration-150 cursor-pointer select-none outline-none",
    "focus-visible:border-ring focus-visible:bg-background",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
    "data-[placeholder]:text-subtle-foreground",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-9 px-3 text-xs",
        lg: "h-10 px-3.5 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const selectContentVariants = cva([
  "z-50 min-w-[var(--anchor-width)] rounded-xl border border-border bg-surface p-1 text-surface-foreground shadow-overlay",
  "origin-[var(--transform-origin)] transition-all duration-100",
  "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
  "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
  "focus-visible:outline-none",
]);

export const selectItemVariants = cva([
  "relative flex cursor-pointer items-center gap-2 rounded-lg py-2 pr-3 pl-7 text-xs text-foreground select-none outline-none",
  "transition-colors duration-100",
  "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
]);

export type SelectTriggerVariantProps = VariantProps<
  typeof selectTriggerVariants
>;
