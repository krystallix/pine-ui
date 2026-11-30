"use client";

import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  accordionTriggerVariants,
  accordionVariants,
} from "./accordion.variants";

export interface AccordionProps
  extends Omit<BaseAccordion.Root.Props, "className"> {
  className?: BaseAccordion.Root.Props["className"];
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  function Accordion({ className, ...props }, ref) {
    return (
      <BaseAccordion.Root
        ref={ref}
        className={(state) =>
          cn(
            accordionVariants(),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
Accordion.displayName = "Accordion";

export interface AccordionItemProps
  extends Omit<BaseAccordion.Item.Props, "className"> {
  className?: BaseAccordion.Item.Props["className"];
}

export const AccordionItem = React.forwardRef<
  HTMLDivElement,
  AccordionItemProps
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <BaseAccordion.Item
      ref={ref}
      className={(state) =>
        cn(
          "first:rounded-t-xl last:rounded-b-xl",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps
  extends Omit<BaseAccordion.Trigger.Props, "className"> {
  className?: BaseAccordion.Trigger.Props["className"];
}

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <BaseAccordion.Header className="flex">
      <BaseAccordion.Trigger
        ref={ref}
        className={(state) =>
          cn(
            accordionTriggerVariants(),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <span>{children}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-data-[panel-open]:rotate-180"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

export interface AccordionContentProps
  extends Omit<BaseAccordion.Panel.Props, "className"> {
  className?: BaseAccordion.Panel.Props["className"];
}

export const AccordionContent = React.forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(function AccordionContent({ className, children, ...props }, ref) {
  return (
    <BaseAccordion.Panel
      ref={ref}
      className={(state) =>
        cn(
          "overflow-hidden px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </BaseAccordion.Panel>
  );
});
AccordionContent.displayName = "AccordionContent";
