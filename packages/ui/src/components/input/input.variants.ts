import { cva, type VariantProps } from "class-variance-authority";

export const inputVariants = cva(
  [
    "flex w-full rounded-xl border border-input bg-muted text-foreground",
    "placeholder:text-subtle-foreground",
    "transition-colors duration-150 outline-none",
    "focus-visible:border-ring focus-visible:bg-background",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:border-destructive",
    "file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-foreground",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-9 px-3 text-xs",
        lg: "h-10 px-3.5 text-sm",
      },
      invalid: {
        true: "border-destructive focus-visible:border-destructive",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      invalid: false,
    },
  },
);

export type InputVariantProps = VariantProps<typeof inputVariants>;
