"use client";

import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";
import { buttonVariants, type ButtonVariantProps } from "./button.variants";

export interface ButtonProps
  extends Omit<BaseButton.Props, "className">,
    ButtonVariantProps {
  /**
   * Optional className override (supports string or Base UI state callback).
   */
  className?: BaseButton.Props["className"];
  /**
   * Displays a loading spinner and disables user interaction.
   */
  loading?: boolean;
  /**
   * Icon rendered before the button label.
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon rendered after the button label.
   */
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  function Button(
    {
      className,
      variant,
      size,
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <BaseButton
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={(state) =>
          cn(
            buttonVariants({ variant, size }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        {loading ? (
          <Loader2 aria-hidden="true" className="animate-spin" />
        ) : leftIcon ? (
          <span aria-hidden="true" className="inline-flex items-center">
            {leftIcon}
          </span>
        ) : null}
        {children}
        {!loading && rightIcon ? (
          <span aria-hidden="true" className="inline-flex items-center">
            {rightIcon}
          </span>
        ) : null}
      </BaseButton>
    );
  },
);

Button.displayName = "Button";
