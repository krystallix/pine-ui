import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center whitespace-nowrap font-medium",
    "transition-all duration-150 select-none cursor-pointer active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-40",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-flat",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border border-border bg-surface text-foreground hover:bg-muted dark:bg-muted dark:hover:bg-secondary",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
        destructive:
          "border border-destructive/20 bg-destructive/10 text-destructive hover:bg-destructive/20",
      },
      size: {
        sm: "h-8 rounded-lg px-3 text-xs gap-1.5 [&_svg]:size-3.5",
        md: "h-9 rounded-xl px-4 text-xs gap-2 [&_svg]:size-3.5",
        lg: "h-10 rounded-xl px-5 text-sm gap-2 [&_svg]:size-4",
        icon: "h-8 w-8 rounded-lg p-0 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
