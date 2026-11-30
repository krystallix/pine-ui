import { cva } from "class-variance-authority";

export const radioGroupItemVariants = cva([
  "inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface",
  "transition-all duration-150 cursor-pointer hover:border-ring",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
  "data-[checked]:border-primary data-[checked]:bg-primary",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
]);
