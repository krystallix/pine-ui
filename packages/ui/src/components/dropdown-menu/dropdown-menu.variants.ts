import { cva, type VariantProps } from "class-variance-authority";

export const dropdownMenuContentVariants = cva(
  [
    "z-50 min-w-52 rounded-xl border border-border bg-surface p-1 text-surface-foreground shadow-overlay",
    "origin-[var(--transform-origin)] transition-all duration-100",
    "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
    "focus-visible:outline-none",
  ],
);

export const dropdownMenuItemVariants = cva(
  [
    "relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs select-none outline-none",
    "transition-colors duration-100",
    "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
    "[&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "text-foreground",
        destructive:
          "text-destructive data-[highlighted]:bg-destructive/15 data-[highlighted]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type DropdownMenuItemVariantProps = VariantProps<
  typeof dropdownMenuItemVariants
>;
