import { cva, type VariantProps } from "class-variance-authority";

export const textareaVariants = cva(
  [
    "flex min-h-20 w-full rounded-xl border border-input bg-muted px-3 py-2 text-xs text-foreground",
    "placeholder:text-subtle-foreground",
    "transition-colors duration-150 outline-none",
    "focus-visible:border-ring focus-visible:bg-background",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:border-destructive",
  ],
  {
    variants: {
      resize: {
        none: "resize-none",
        vertical: "resize-y",
        both: "resize",
      },
      invalid: {
        true: "border-destructive focus-visible:border-destructive",
        false: "",
      },
    },
    defaultVariants: {
      resize: "vertical",
      invalid: false,
    },
  },
);

export type TextareaVariantProps = VariantProps<typeof textareaVariants>;
