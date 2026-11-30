"use client";

import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import { cn } from "../../lib/cn";
import { inputVariants, type InputVariantProps } from "./input.variants";

export interface InputProps
  extends Omit<BaseInput.Props, "size" | "className">,
    InputVariantProps {
  /**
   * Optional className override (supports string or Base UI state callback).
   */
  className?: BaseInput.Props["className"];
  /**
   * Native HTML input size attribute (renamed to avoid conflict with visual size variant).
   */
  htmlSize?: number;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    { className, size, invalid, htmlSize, "aria-invalid": ariaInvalid, ...props },
    ref,
  ) {
    const isInvalid = Boolean(invalid || ariaInvalid === true || ariaInvalid === "true");

    return (
      <BaseInput
        ref={ref}
        size={htmlSize}
        aria-invalid={isInvalid || undefined}
        className={(state) =>
          cn(
            inputVariants({ size, invalid: isInvalid }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
