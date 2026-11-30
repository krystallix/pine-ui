"use client";

import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { cn } from "../../lib/cn";
import { radioGroupItemVariants } from "./radio-group.variants";

export interface RadioGroupProps
  extends Omit<BaseRadioGroup.Props, "className"> {
  className?: BaseRadioGroup.Props["className"];
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    return (
      <BaseRadioGroup
        ref={ref}
        className={(state) =>
          cn(
            "grid gap-2.5",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends Omit<BaseRadio.Root.Props, "className"> {
  className?: BaseRadio.Root.Props["className"];
}

export const RadioGroupItem = React.forwardRef<
  HTMLButtonElement,
  RadioGroupItemProps
>(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <BaseRadio.Root
      ref={ref}
      className={(state) =>
        cn(
          radioGroupItemVariants(),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <BaseRadio.Indicator className="flex items-center justify-center">
        <span className="size-1.5 rounded-full bg-primary-foreground" />
      </BaseRadio.Indicator>
    </BaseRadio.Root>
  );
});
RadioGroupItem.displayName = "RadioGroupItem";
