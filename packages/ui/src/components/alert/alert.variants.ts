import { cva, type VariantProps } from "class-variance-authority";

export const alertVariants = cva(
  "flex items-start gap-2.5 rounded-xl border p-3 text-xs",
  {
    variants: {
      variant: {
        info: "border-border bg-muted text-foreground",
        warning:
          "border-accent-foreground/25 bg-accent text-accent-foreground",
        error:
          "border-destructive/25 bg-destructive/10 text-destructive",
        success:
          "border-success/25 bg-success/10 text-success",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

export type AlertVariantProps = VariantProps<typeof alertVariants>;
