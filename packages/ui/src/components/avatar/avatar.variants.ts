import { cva, type VariantProps } from "class-variance-authority";

export const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary font-medium text-foreground select-none",
  {
    variants: {
      size: {
        sm: "size-7 text-xs",
        md: "size-9 text-xs",
        lg: "size-11 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type AvatarVariantProps = VariantProps<typeof avatarVariants>;
