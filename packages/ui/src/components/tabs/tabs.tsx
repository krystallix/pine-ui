"use client";

import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../../lib/cn";
import {
  tabsListVariants,
  tabsTriggerVariants,
  type TabsListVariantProps,
  type TabsTriggerVariantProps,
} from "./tabs.variants";

export type TabsProps = BaseTabs.Root.Props;
export const Tabs = BaseTabs.Root;

export interface TabsListProps
  extends Omit<BaseTabs.List.Props, "className">,
    TabsListVariantProps {
  className?: BaseTabs.List.Props["className"];
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList({ className, variant, ...props }, ref) {
    return (
      <BaseTabs.List
        ref={ref}
        className={(state) =>
          cn(
            tabsListVariants({ variant }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps
  extends Omit<BaseTabs.Tab.Props, "className">,
    TabsTriggerVariantProps {
  className?: BaseTabs.Tab.Props["className"];
}

export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  TabsTriggerProps
>(function TabsTrigger({ className, variant, ...props }, ref) {
  return (
    <BaseTabs.Tab
      ref={ref}
      className={(state) =>
        cn(
          tabsTriggerVariants({ variant }),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps
  extends Omit<BaseTabs.Panel.Props, "className"> {
  className?: BaseTabs.Panel.Props["className"];
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  function TabsContent({ className, ...props }, ref) {
    return (
      <BaseTabs.Panel
        ref={ref}
        className={(state) =>
          cn(
            "mt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
TabsContent.displayName = "TabsContent";
