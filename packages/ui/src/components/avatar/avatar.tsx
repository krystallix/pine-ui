"use client";

import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cn } from "../../lib/cn";
import { avatarVariants, type AvatarVariantProps } from "./avatar.variants";

export interface AvatarProps
  extends Omit<BaseAvatar.Root.Props, "className">,
    AvatarVariantProps {
  className?: BaseAvatar.Root.Props["className"];
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  function Avatar({ className, size, ...props }, ref) {
    return (
      <BaseAvatar.Root
        ref={ref}
        className={(state) =>
          cn(
            avatarVariants({ size }),
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
Avatar.displayName = "Avatar";

export interface AvatarImageProps
  extends Omit<BaseAvatar.Image.Props, "className"> {
  className?: BaseAvatar.Image.Props["className"];
}

export const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage({ className, ...props }, ref) {
    return (
      <BaseAvatar.Image
        ref={ref}
        className={(state) =>
          cn(
            "size-full object-cover",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);
AvatarImage.displayName = "AvatarImage";

export interface AvatarFallbackProps
  extends Omit<BaseAvatar.Fallback.Props, "className"> {
  className?: BaseAvatar.Fallback.Props["className"];
}

export const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  AvatarFallbackProps
>(function AvatarFallback({ className, ...props }, ref) {
  return (
    <BaseAvatar.Fallback
      ref={ref}
      className={(state) =>
        cn(
          "flex size-full items-center justify-center bg-secondary font-mono text-xs font-medium text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});
AvatarFallback.displayName = "AvatarFallback";
