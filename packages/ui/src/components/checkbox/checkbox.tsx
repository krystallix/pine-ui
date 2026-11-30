"use client";

import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/cn";
import { checkboxVariants, type CheckboxVariantProps } from "./checkbox.variants";

export interface CheckboxProps
  extends Omit<BaseCheckbox.Root.Props, "className">,
    CheckboxVariantProps {
  className?: BaseCheckbox.Root.Props["className"];
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox({ className, size, indeterminate, ...props }, ref) {
    return (
      <BaseCheckbox.Root
        ref={ref}
        indeterminate={indeterminate}
        className={(state) =>
          cn(
            checkboxVariants({ size }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <BaseCheckbox.Indicator className="flex items-center justify-center text-current">
          {indeterminate ? (
            <Minus aria-hidden="true" className="size-3 stroke-2" />
          ) : (
            <Check aria-hidden="true" className="size-3 stroke-2" />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    );
  },
);

Checkbox.displayName = "Checkbox";
