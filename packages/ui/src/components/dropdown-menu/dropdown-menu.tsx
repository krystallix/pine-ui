"use client";

import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  dropdownMenuContentVariants,
  dropdownMenuItemVariants,
  type DropdownMenuItemVariantProps,
} from "./dropdown-menu.variants";

export type DropdownMenuProps = BaseMenu.Root.Props;
export const DropdownMenu = BaseMenu.Root;

export type DropdownMenuTriggerProps = BaseMenu.Trigger.Props;
export const DropdownMenuTrigger = BaseMenu.Trigger;

export type DropdownMenuGroupProps = BaseMenu.Group.Props;
export const DropdownMenuGroup = BaseMenu.Group;

export interface DropdownMenuContentProps
  extends Omit<BaseMenu.Popup.Props, "className"> {
  className?: BaseMenu.Popup.Props["className"];
  side?: BaseMenu.Positioner.Props["side"];
  align?: BaseMenu.Positioner.Props["align"];
  sideOffset?: number;
}

export const DropdownMenuContent = React.forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(function DropdownMenuContent(
  { className, side = "bottom", align = "start", sideOffset = 6, ...props },
  ref,
) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <BaseMenu.Popup
          ref={ref}
          className={(state) =>
            cn(
              dropdownMenuContentVariants(),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
});
DropdownMenuContent.displayName = "DropdownMenuContent";

export interface DropdownMenuItemProps
  extends Omit<BaseMenu.Item.Props, "className">,
    DropdownMenuItemVariantProps {
  className?: BaseMenu.Item.Props["className"];
}

export const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuItemProps
>(function DropdownMenuItem({ className, variant, ...props }, ref) {
  return (
    <BaseMenu.Item
      ref={ref}
      className={(state) =>
        cn(
          dropdownMenuItemVariants({ variant }),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
DropdownMenuItem.displayName = "DropdownMenuItem";

export interface DropdownMenuCheckboxItemProps
  extends Omit<BaseMenu.CheckboxItem.Props, "className"> {
  className?: BaseMenu.CheckboxItem.Props["className"];
}

export const DropdownMenuCheckboxItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuCheckboxItemProps
>(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <BaseMenu.CheckboxItem
      ref={ref}
      className={(state) =>
        cn(
          dropdownMenuItemVariants(),
          "pl-7",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <BaseMenu.CheckboxItemIndicator className="absolute left-2 inline-flex items-center justify-center">
        <Check aria-hidden="true" className="size-3.5" />
      </BaseMenu.CheckboxItemIndicator>
      {children}
    </BaseMenu.CheckboxItem>
  );
});
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export interface DropdownMenuLabelProps
  extends Omit<BaseMenu.GroupLabel.Props, "className"> {
  className?: BaseMenu.GroupLabel.Props["className"];
}

export const DropdownMenuLabel = React.forwardRef<
  HTMLDivElement,
  DropdownMenuLabelProps
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return (
    <BaseMenu.GroupLabel
      ref={ref}
      className={(state) =>
        cn(
          "px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export interface DropdownMenuSeparatorProps
  extends Omit<BaseMenu.Separator.Props, "className"> {
  className?: BaseMenu.Separator.Props["className"];
}

export const DropdownMenuSeparator = React.forwardRef<
  HTMLDivElement,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <BaseMenu.Separator
      ref={ref}
      className={(state) =>
        cn(
          "my-1 h-px bg-border",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
