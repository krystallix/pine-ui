import { cva, type VariantProps } from "class-variance-authority";

export const tabsListVariants = cva("inline-flex items-center", {
  variants: {
    variant: {
      segmented:
        "gap-1 rounded-xl border border-border bg-surface p-1 shadow-flat",
      underline: "gap-4 border-b border-border",
    },
  },
  defaultVariants: {
    variant: "segmented",
  },
});

export const tabsTriggerVariants = cva(
  [
    "inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors duration-150 cursor-pointer select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
  ],
  {
    variants: {
      variant: {
        segmented: [
          "h-7 rounded-lg border border-transparent px-2.5 text-xs text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
          "data-[active]:border-border data-[active]:bg-secondary data-[active]:text-foreground data-[active]:font-semibold",
        ],
        underline: [
          "-mb-px border-b-2 border-transparent pb-2 text-xs text-muted-foreground hover:text-foreground",
          "data-[active]:border-primary data-[active]:text-foreground data-[active]:font-semibold",
        ],
      },
    },
    defaultVariants: {
      variant: "segmented",
    },
  },
);

export type TabsListVariantProps = VariantProps<typeof tabsListVariants>;
export type TabsTriggerVariantProps = VariantProps<typeof tabsTriggerVariants>;
