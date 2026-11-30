import { cva, type VariantProps } from "class-variance-authority";

export const badgeVariants = cva(
  [
    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5",
    "text-xs font-semibold leading-tight select-none whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        neutral: "border-border bg-secondary text-secondary-foreground",
        accent: "border-accent-foreground/30 bg-accent text-accent-foreground",
        success: "border-success/30 bg-success/15 text-success",
        destructive: "border-destructive/30 bg-destructive/15 text-destructive",
        info: "border-info/30 bg-info/15 text-info",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
