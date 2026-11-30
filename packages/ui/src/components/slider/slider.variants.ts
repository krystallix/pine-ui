import { cva } from "class-variance-authority";

export const sliderTrackVariants = cva(
  "relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary",
);

export const sliderThumbVariants = cva([
  "block size-4 rounded-full border border-border-strong bg-background shadow-flat",
  "transition-transform duration-100 cursor-pointer",
  "hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
]);
