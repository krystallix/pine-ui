"use client";

import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../../lib/cn";
import {
  popoverContentVariants,
  type PopoverContentVariantProps,
} from "./popover.variants";

export type PopoverProps = BasePopover.Root.Props;
export const Popover = BasePopover.Root;

export type PopoverTriggerProps = BasePopover.Trigger.Props;
export const PopoverTrigger = BasePopover.Trigger;

export type PopoverCloseProps = BasePopover.Close.Props;
export const PopoverClose = BasePopover.Close;

export interface PopoverContentProps
  extends Omit<BasePopover.Popup.Props, "className">,
    PopoverContentVariantProps {
  className?: BasePopover.Popup.Props["className"];
  side?: BasePopover.Positioner.Props["side"];
  align?: BasePopover.Positioner.Props["align"];
  sideOffset?: number;
}

export const PopoverContent = React.forwardRef<
  HTMLDivElement,
  PopoverContentProps
>(function PopoverContent(
  { className, size, side = "bottom", align = "center", sideOffset = 6, ...props },
  ref,
) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <BasePopover.Popup
          ref={ref}
          className={(state) =>
            cn(
              popoverContentVariants({ size }),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
});
PopoverContent.displayName = "PopoverContent";

export interface PopoverTitleProps
  extends Omit<BasePopover.Title.Props, "className"> {
  className?: BasePopover.Title.Props["className"];
}

export const PopoverTitle = React.forwardRef<
  HTMLHeadingElement,
  PopoverTitleProps
>(function PopoverTitle({ className, ...props }, ref) {
  return (
    <BasePopover.Title
      ref={ref}
      className={(state) =>
        cn(
          "font-sans text-xs font-medium text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
PopoverTitle.displayName = "PopoverTitle";

export interface PopoverDescriptionProps
  extends Omit<BasePopover.Description.Props, "className"> {
  className?: BasePopover.Description.Props["className"];
}

export const PopoverDescription = React.forwardRef<
  HTMLParagraphElement,
  PopoverDescriptionProps
>(function PopoverDescription({ className, ...props }, ref) {
  return (
    <BasePopover.Description
      ref={ref}
      className={(state) =>
        cn(
          "mt-1 text-xs leading-relaxed text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
PopoverDescription.displayName = "PopoverDescription";
