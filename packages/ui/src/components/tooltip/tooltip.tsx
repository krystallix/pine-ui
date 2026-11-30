"use client";

import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "../../lib/cn";
import {
  tooltipContentVariants,
  type TooltipContentVariantProps,
} from "./tooltip.variants";

export type TooltipProviderProps = BaseTooltip.Provider.Props;
export const TooltipProvider = BaseTooltip.Provider;

export type TooltipProps = BaseTooltip.Root.Props;
export const Tooltip = BaseTooltip.Root;

export type TooltipTriggerProps = BaseTooltip.Trigger.Props;
export const TooltipTrigger = BaseTooltip.Trigger;

export interface TooltipContentProps
  extends Omit<BaseTooltip.Popup.Props, "className">,
    TooltipContentVariantProps {
  className?: BaseTooltip.Popup.Props["className"];
  side?: BaseTooltip.Positioner.Props["side"];
  align?: BaseTooltip.Positioner.Props["align"];
  sideOffset?: number;
}

export const TooltipContent = React.forwardRef<
  HTMLDivElement,
  TooltipContentProps
>(function TooltipContent(
  { className, variant, side = "top", align = "center", sideOffset = 6, ...props },
  ref,
) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <BaseTooltip.Popup
          ref={ref}
          className={(state) =>
            cn(
              tooltipContentVariants({ variant }),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
});
TooltipContent.displayName = "TooltipContent";
