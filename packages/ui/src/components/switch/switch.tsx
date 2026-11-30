"use client";

import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../../lib/cn";
import {
  switchThumbVariants,
  switchVariants,
  type SwitchVariantProps,
} from "./switch.variants";

export interface SwitchProps
  extends Omit<BaseSwitch.Root.Props, "className">,
    SwitchVariantProps {
  className?: BaseSwitch.Root.Props["className"];
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch({ className, size, ...props }, ref) {
    return (
      <BaseSwitch.Root
        ref={ref}
        className={(state) =>
          cn(
            switchVariants({ size }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <BaseSwitch.Thumb className={switchThumbVariants({ size })} />
      </BaseSwitch.Root>
    );
  },
);

Switch.displayName = "Switch";
