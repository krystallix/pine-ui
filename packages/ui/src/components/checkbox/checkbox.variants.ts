import { cva, type VariantProps } from "class-variance-authority";

export const checkboxVariants = cva(
  [
    "inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface",
    "transition-all duration-150 cursor-pointer hover:border-ring",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground",
    "data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
  ],
  {
    variants: {
      size: {
        sm: "size-3.5",
        md: "size-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type CheckboxVariantProps = VariantProps<typeof checkboxVariants>;
