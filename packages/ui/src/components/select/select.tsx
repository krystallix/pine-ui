"use client";

import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  selectContentVariants,
  selectItemVariants,
  selectTriggerVariants,
  type SelectTriggerVariantProps,
} from "./select.variants";

export const Select = BaseSelect.Root;
export type SelectProps<
  Value = string,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>;

export type SelectGroupProps = BaseSelect.Group.Props;
export const SelectGroup = BaseSelect.Group;

export interface SelectValueProps
  extends Omit<BaseSelect.Value.Props, "className"> {
  className?: BaseSelect.Value.Props["className"];
}

export const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(
  function SelectValue({ className, ...props }, ref) {
    return (
      <BaseSelect.Value
        ref={ref}
        className={(state) =>
          cn(
            "truncate",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
SelectValue.displayName = "SelectValue";

export interface SelectTriggerProps
  extends Omit<BaseSelect.Trigger.Props, "className">,
    SelectTriggerVariantProps {
  className?: BaseSelect.Trigger.Props["className"];
}

export const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  SelectTriggerProps
>(function SelectTrigger({ className, size, children, ...props }, ref) {
  return (
    <BaseSelect.Trigger
      ref={ref}
      className={(state) =>
        cn(
          selectTriggerVariants({ size }),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
      <BaseSelect.Icon className="inline-flex shrink-0 text-subtle-foreground">
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
});
SelectTrigger.displayName = "SelectTrigger";

export interface SelectContentProps
  extends Omit<BaseSelect.Popup.Props, "className"> {
  className?: BaseSelect.Popup.Props["className"];
  side?: BaseSelect.Positioner.Props["side"];
  align?: BaseSelect.Positioner.Props["align"];
  sideOffset?: number;
}

export const SelectContent = React.forwardRef<
  HTMLDivElement,
  SelectContentProps
>(function SelectContent(
  { className, side = "bottom", align = "start", sideOffset = 6, children, ...props },
  ref,
) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        className="z-50"
      >
        <BaseSelect.Popup
          ref={ref}
          className={(state) =>
            cn(
              selectContentVariants(),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          <BaseSelect.List className="max-h-60 overflow-y-auto">
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
});
SelectContent.displayName = "SelectContent";

export interface SelectItemProps
  extends Omit<BaseSelect.Item.Props, "className"> {
  className?: BaseSelect.Item.Props["className"];
}

export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  function SelectItem({ className, children, ...props }, ref) {
    return (
      <BaseSelect.Item
        ref={ref}
        className={(state) =>
          cn(
            selectItemVariants(),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <BaseSelect.ItemIndicator className="absolute left-2 inline-flex items-center justify-center text-foreground">
          <Check aria-hidden="true" className="size-3.5" />
        </BaseSelect.ItemIndicator>
        <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
      </BaseSelect.Item>
    );
  },
);
SelectItem.displayName = "SelectItem";

export interface SelectGroupLabelProps
  extends Omit<BaseSelect.GroupLabel.Props, "className"> {
  className?: BaseSelect.GroupLabel.Props["className"];
}

export const SelectGroupLabel = React.forwardRef<
  HTMLDivElement,
  SelectGroupLabelProps
>(function SelectGroupLabel({ className, ...props }, ref) {
  return (
    <BaseSelect.GroupLabel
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
SelectGroupLabel.displayName = "SelectGroupLabel";

export interface SelectSeparatorProps
  extends Omit<BaseSelect.Separator.Props, "className"> {
  className?: BaseSelect.Separator.Props["className"];
}

export const SelectSeparator = React.forwardRef<
  HTMLDivElement,
  SelectSeparatorProps
>(function SelectSeparator({ className, ...props }, ref) {
  return (
    <BaseSelect.Separator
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
SelectSeparator.displayName = "SelectSeparator";
