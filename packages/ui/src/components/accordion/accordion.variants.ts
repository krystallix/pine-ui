import { cva } from "class-variance-authority";

export const accordionVariants = cva(
  "w-full divide-y divide-border rounded-xl border border-border bg-surface",
);

export const accordionTriggerVariants = cva([
  "group flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-foreground",
  "transition-colors duration-150 cursor-pointer hover:bg-muted/60",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
]);
