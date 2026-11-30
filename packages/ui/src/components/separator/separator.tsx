"use client";

import * as React from "react";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn } from "../../lib/cn";
import {
  separatorVariants,
  type SeparatorVariantProps,
} from "./separator.variants";

export interface SeparatorProps
  extends Omit<BaseSeparator.Props, "className" | "orientation">,
    SeparatorVariantProps {
  className?: BaseSeparator.Props["className"];
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { className, orientation = "horizontal", ...props },
    ref,
  ) {
    const resolvedOrientation = orientation ?? "horizontal";
    return (
      <BaseSeparator
        ref={ref}
        orientation={resolvedOrientation}
        className={(state) =>
          cn(
            separatorVariants({ orientation: resolvedOrientation }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
