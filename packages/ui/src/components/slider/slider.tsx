"use client";

import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../../lib/cn";
import { sliderThumbVariants, sliderTrackVariants } from "./slider.variants";

export interface SliderProps
  extends Omit<BaseSlider.Root.Props, "className"> {
  className?: BaseSlider.Root.Props["className"];
}

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  function Slider({ className, ...props }, ref) {
    return (
      <BaseSlider.Root
        ref={ref}
        className={(state) =>
          cn(
            "relative flex w-full touch-none items-center select-none",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <BaseSlider.Control className="flex w-full items-center py-2">
          <BaseSlider.Track className={sliderTrackVariants()}>
            <BaseSlider.Indicator className="h-full rounded-full bg-primary" />
            <BaseSlider.Thumb className={sliderThumbVariants()} />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    );
  },
);
Slider.displayName = "Slider";
