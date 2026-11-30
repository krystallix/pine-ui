import * as React from "react";
import { cn } from "../../lib/cn";
import { alertVariants, type AlertVariantProps } from "./alert.variants";

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    AlertVariantProps {
  /**
   * Optional leading icon.
   */
  icon?: React.ReactNode;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert({ className, variant, icon, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        {icon ? (
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 [&_svg]:size-4"
          >
            {icon}
          </span>
        ) : null}
        <div className="min-w-0 flex-1 space-y-1">{children}</div>
      </div>
    );
  },
);
Alert.displayName = "Alert";

export interface AlertTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {}

export const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  function AlertTitle({ className, ...props }, ref) {
    return (
      <h5
        ref={ref}
        className={cn("font-semibold leading-tight tracking-tight", className)}
        {...props}
      />
    );
  },
);
AlertTitle.displayName = "AlertTitle";

export interface AlertDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

export const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  AlertDescriptionProps
>(function AlertDescription({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cn("leading-relaxed opacity-90", className)}
      {...props}
    />
  );
});
AlertDescription.displayName = "AlertDescription";
