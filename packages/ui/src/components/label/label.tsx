import * as React from "react";
import { cn } from "../../lib/cn";
import { labelVariants, type LabelVariantProps } from "./label.variants";

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    LabelVariantProps {
  /**
   * Renders a subtle visual indicator for required fields.
   */
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  function Label({ className, variant, required, children, ...props }, ref) {
    return (
      <label
        ref={ref}
        className={cn(labelVariants({ variant }), className)}
        {...props}
      >
        {children}
        {required ? (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        ) : null}
      </label>
    );
  },
);

Label.displayName = "Label";
