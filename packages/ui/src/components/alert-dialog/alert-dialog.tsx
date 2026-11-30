"use client";

import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { cn } from "../../lib/cn";
import {
  alertDialogBackdropVariants,
  alertDialogContentVariants,
  type AlertDialogContentVariantProps,
} from "./alert-dialog.variants";

export type AlertDialogProps = BaseAlertDialog.Root.Props;
export const AlertDialog = BaseAlertDialog.Root;

export type AlertDialogTriggerProps = BaseAlertDialog.Trigger.Props;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;

export type AlertDialogCloseProps = BaseAlertDialog.Close.Props;
export const AlertDialogClose = BaseAlertDialog.Close;

export interface AlertDialogContentProps
  extends Omit<BaseAlertDialog.Popup.Props, "className">,
    AlertDialogContentVariantProps {
  className?: BaseAlertDialog.Popup.Props["className"];
}

export const AlertDialogContent = React.forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(function AlertDialogContent({ className, size, children, ...props }, ref) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className={alertDialogBackdropVariants()} />
      <BaseAlertDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseAlertDialog.Popup
          ref={ref}
          className={(state) =>
            cn(
              alertDialogContentVariants({ size }),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
});
AlertDialogContent.displayName = "AlertDialogContent";

export interface AlertDialogHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const AlertDialogHeader = React.forwardRef<
  HTMLDivElement,
  AlertDialogHeaderProps
>(function AlertDialogHeader({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
});
AlertDialogHeader.displayName = "AlertDialogHeader";

export interface AlertDialogFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const AlertDialogFooter = React.forwardRef<
  HTMLDivElement,
  AlertDialogFooterProps
>(function AlertDialogFooter({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
});
AlertDialogFooter.displayName = "AlertDialogFooter";

export interface AlertDialogTitleProps
  extends Omit<BaseAlertDialog.Title.Props, "className"> {
  className?: BaseAlertDialog.Title.Props["className"];
}

export const AlertDialogTitle = React.forwardRef<
  HTMLHeadingElement,
  AlertDialogTitleProps
>(function AlertDialogTitle({ className, ...props }, ref) {
  return (
    <BaseAlertDialog.Title
      ref={ref}
      className={(state) =>
        cn(
          "text-sm font-semibold tracking-tight text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
AlertDialogTitle.displayName = "AlertDialogTitle";

export interface AlertDialogDescriptionProps
  extends Omit<BaseAlertDialog.Description.Props, "className"> {
  className?: BaseAlertDialog.Description.Props["className"];
}

export const AlertDialogDescription = React.forwardRef<
  HTMLParagraphElement,
  AlertDialogDescriptionProps
>(function AlertDialogDescription({ className, ...props }, ref) {
  return (
    <BaseAlertDialog.Description
      ref={ref}
      className={(state) =>
        cn(
          "text-xs leading-relaxed text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
AlertDialogDescription.displayName = "AlertDialogDescription";
