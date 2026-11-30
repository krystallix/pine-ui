import { cva, type VariantProps } from "class-variance-authority";

export const sheetBackdropVariants = cva([
  "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs",
  "transition-opacity duration-200",
  "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
]);

export const sheetContentVariants = cva(
  [
    "fixed z-50 flex flex-col bg-surface text-surface-foreground shadow-overlay",
    "transition-transform duration-200 ease-out focus-visible:outline-none",
  ],
  {
    variants: {
      side: {
        right: [
          "inset-y-0 right-0 h-full w-80 max-w-full border-l border-border sm:w-96",
          "data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
        ],
        left: [
          "inset-y-0 left-0 h-full w-80 max-w-full border-r border-border sm:w-96",
          "data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
        ],
        top: [
          "inset-x-0 top-0 w-full border-b border-border",
          "data-[starting-style]:-translate-y-full data-[ending-style]:-translate-y-full",
        ],
        bottom: [
          "inset-x-0 bottom-0 w-full border-t border-border",
          "data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
        ],
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

export type SheetContentVariantProps = VariantProps<typeof sheetContentVariants>;
