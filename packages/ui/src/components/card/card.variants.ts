import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva(
  "rounded-2xl border border-border bg-surface text-surface-foreground",
  {
    variants: {
      elevation: {
        flat: "shadow-flat",
        raised: "shadow-raised",
        overlay: "shadow-overlay",
      },
    },
    defaultVariants: {
      elevation: "raised",
    },
  },
);

export type CardVariantProps = VariantProps<typeof cardVariants>;
