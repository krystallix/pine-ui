import * as React from "react";
import { cn } from "../../lib/cn";
import { textareaVariants, type TextareaVariantProps } from "./textarea.variants";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    TextareaVariantProps {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { className, resize, invalid, "aria-invalid": ariaInvalid, ...props },
    ref,
  ) {
    const isInvalid = Boolean(
      invalid || ariaInvalid === true || ariaInvalid === "true",
    );

    return (
      <textarea
        ref={ref}
        aria-invalid={isInvalid || undefined}
        className={cn(textareaVariants({ resize, invalid: isInvalid }), className)}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";
