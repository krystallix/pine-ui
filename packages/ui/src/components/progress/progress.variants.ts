import { cva, type VariantProps } from "class-variance-authority";

export const progressTrackVariants = cva(
  "relative w-full overflow-hidden rounded-full bg-secondary",
  {
    variants: {
      size: {
        sm: "h-1.5",
        md: "h-2",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type ProgressVariantProps = VariantProps<typeof progressTrackVariants>;
