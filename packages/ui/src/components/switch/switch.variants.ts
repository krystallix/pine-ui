import { cva, type VariantProps } from "class-variance-authority";

export const switchVariants = cva(
  [
    "peer relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer",
    "border-border-strong bg-border dark:border-border dark:bg-secondary",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "data-[checked]:border-success data-[checked]:bg-success",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
  ],
  {
    variants: {
      size: {
        sm: "h-4 w-7",
        md: "h-5 w-9",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const switchThumbVariants = cva(
  [
    "pointer-events-none inline-block rounded-full bg-white shadow-flat",
    "transition-transform duration-150",
  ],
  {
    variants: {
      size: {
        sm: "size-3 translate-x-0.5 data-[checked]:translate-x-3",
        md: "size-3.5 translate-x-0.5 data-[checked]:translate-x-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type SwitchVariantProps = VariantProps<typeof switchVariants>;
