"use client";

import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../../lib/cn";
import {
  progressTrackVariants,
  type ProgressVariantProps,
} from "./progress.variants";

export interface ProgressProps
  extends Omit<BaseProgress.Root.Props, "className">,
    ProgressVariantProps {
  className?: BaseProgress.Root.Props["className"];
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  function Progress({ className, size, ...props }, ref) {
    return (
      <BaseProgress.Root
        ref={ref}
        className={(state) =>
          cn(
            "w-full",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <BaseProgress.Track className={progressTrackVariants({ size })}>
          <BaseProgress.Indicator className="h-full rounded-full bg-primary transition-all duration-200" />
        </BaseProgress.Track>
      </BaseProgress.Root>
    );
  },
);
Progress.displayName = "Progress";
