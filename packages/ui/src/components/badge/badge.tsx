import * as React from "react";
import { cn } from "../../lib/cn";
import { badgeVariants, type BadgeVariantProps } from "./badge.variants";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    BadgeVariantProps {
  /**
   * Renders a leading status dot matching the badge tone.
   */
  dot?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge({ className, variant, dot = false, children, ...props }, ref) {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant }), className)}
        {...props}
      >
        {dot ? (
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-current"
          />
        ) : null}
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
