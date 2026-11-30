import { cva, type VariantProps } from "class-variance-authority";

export const labelVariants = cva(
  [
    "inline-flex items-center gap-1 leading-none select-none",
    "peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
  ],
  {
    variants: {
      variant: {
        default: "font-sans text-xs font-medium text-foreground",
        mono: "font-mono text-xs uppercase tracking-wider text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type LabelVariantProps = VariantProps<typeof labelVariants>;
