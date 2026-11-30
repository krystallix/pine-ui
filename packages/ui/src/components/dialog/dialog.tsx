"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  dialogBackdropVariants,
  dialogContentVariants,
  type DialogContentVariantProps,
} from "./dialog.variants";

export type DialogProps = BaseDialog.Root.Props;
export const Dialog = BaseDialog.Root;

export type DialogTriggerProps = BaseDialog.Trigger.Props;
export const DialogTrigger = BaseDialog.Trigger;

export type DialogPortalProps = BaseDialog.Portal.Props;
export const DialogPortal = BaseDialog.Portal;

export type DialogCloseProps = BaseDialog.Close.Props;
export const DialogClose = BaseDialog.Close;

export interface DialogBackdropProps
  extends Omit<BaseDialog.Backdrop.Props, "className"> {
  className?: BaseDialog.Backdrop.Props["className"];
}

export const DialogBackdrop = React.forwardRef<
  HTMLDivElement,
  DialogBackdropProps
>(function DialogBackdrop({ className, ...props }, ref) {
  return (
    <BaseDialog.Backdrop
      ref={ref}
      className={(state) =>
        cn(
          dialogBackdropVariants(),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
DialogBackdrop.displayName = "DialogBackdrop";

export interface DialogContentProps
  extends Omit<BaseDialog.Popup.Props, "className">,
    DialogContentVariantProps {
  className?: BaseDialog.Popup.Props["className"];
  /**
   * Renders a top-right close button inside the dialog.
   * @default true
   */
  showCloseButton?: boolean;
}

export const DialogContent = React.forwardRef<
  HTMLDivElement,
  DialogContentProps
>(function DialogContent(
  { className, size, showCloseButton = true, children, ...props },
  ref,
) {
  return (
    <BaseDialog.Portal>
      <DialogBackdrop />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseDialog.Popup
          ref={ref}
          className={(state) =>
            cn(
              dialogContentVariants({ size }),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
          {showCloseButton ? (
            <BaseDialog.Close
              aria-label="Close dialog"
              className={cn(
                "absolute top-4 right-4 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground",
                "transition-colors duration-150 hover:bg-secondary hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
              )}
            >
              <X aria-hidden="true" className="size-4" />
            </BaseDialog.Close>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
});
DialogContent.displayName = "DialogContent";

export interface DialogHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  function DialogHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-1.5 pr-6", className)}
        {...props}
      />
    );
  },
);
DialogHeader.displayName = "DialogHeader";

export interface DialogFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  function DialogFooter({ className, ...props }, ref) {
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
  },
);
DialogFooter.displayName = "DialogFooter";

export interface DialogTitleProps
  extends Omit<BaseDialog.Title.Props, "className"> {
  className?: BaseDialog.Title.Props["className"];
}

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  DialogTitleProps
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <BaseDialog.Title
      ref={ref}
      className={(state) =>
        cn(
          "font-sans text-base font-medium leading-tight tracking-tight text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
DialogTitle.displayName = "DialogTitle";

export interface DialogDescriptionProps
  extends Omit<BaseDialog.Description.Props, "className"> {
  className?: BaseDialog.Description.Props["className"];
}

export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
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
DialogDescription.displayName = "DialogDescription";
