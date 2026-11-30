"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  sheetBackdropVariants,
  sheetContentVariants,
  type SheetContentVariantProps,
} from "./sheet.variants";

export type SheetProps = BaseDialog.Root.Props;
export const Sheet = BaseDialog.Root;

export type SheetTriggerProps = BaseDialog.Trigger.Props;
export const SheetTrigger = BaseDialog.Trigger;

export type SheetCloseProps = BaseDialog.Close.Props;
export const SheetClose = BaseDialog.Close;

export interface SheetContentProps
  extends Omit<BaseDialog.Popup.Props, "className">,
    SheetContentVariantProps {
  className?: BaseDialog.Popup.Props["className"];
  showCloseButton?: boolean;
}

export const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  function SheetContent(
    { className, side = "right", showCloseButton = true, children, ...props },
    ref,
  ) {
    return (
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={sheetBackdropVariants()} />
        <BaseDialog.Popup
          ref={ref}
          className={(state) =>
            cn(
              sheetContentVariants({ side }),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
          {showCloseButton ? (
            <BaseDialog.Close
              aria-label="Close sheet"
              className={cn(
                "absolute top-3.5 right-4 inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground",
                "transition-colors duration-150 hover:bg-secondary hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <X aria-hidden="true" className="size-4" />
            </BaseDialog.Close>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    );
  },
);
SheetContent.displayName = "SheetContent";

export interface SheetHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const SheetHeader = React.forwardRef<HTMLDivElement, SheetHeaderProps>(
  function SheetHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex shrink-0 flex-col gap-1 border-b border-border px-5 py-4 pr-12",
          className,
        )}
        {...props}
      />
    );
  },
);
SheetHeader.displayName = "SheetHeader";

export interface SheetBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

export const SheetBody = React.forwardRef<HTMLDivElement, SheetBodyProps>(
  function SheetBody({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex-1 overflow-y-auto px-5 py-4 text-xs", className)}
        {...props}
      />
    );
  },
);
SheetBody.displayName = "SheetBody";

export interface SheetFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const SheetFooter = React.forwardRef<HTMLDivElement, SheetFooterProps>(
  function SheetFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex shrink-0 items-center justify-end gap-2 px-5 py-4",
          className,
        )}
        {...props}
      />
    );
  },
);
SheetFooter.displayName = "SheetFooter";

export interface SheetTitleProps
  extends Omit<BaseDialog.Title.Props, "className"> {
  className?: BaseDialog.Title.Props["className"];
}

export const SheetTitle = React.forwardRef<HTMLHeadingElement, SheetTitleProps>(
  function SheetTitle({ className, ...props }, ref) {
    return (
      <BaseDialog.Title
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
  },
);
SheetTitle.displayName = "SheetTitle";

export interface SheetDescriptionProps
  extends Omit<BaseDialog.Description.Props, "className"> {
  className?: BaseDialog.Description.Props["className"];
}

export const SheetDescription = React.forwardRef<
  HTMLParagraphElement,
  SheetDescriptionProps
>(function SheetDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
      ref={ref}
      className={(state) =>
        cn(
          "text-xs text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
SheetDescription.displayName = "SheetDescription";
