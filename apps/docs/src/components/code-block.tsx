"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button, cn } from "@risewise/pine-ui";
import { SyntaxHighlight } from "./syntax-highlight";

export interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  className?: string;
}

export function CodeBlock({
  code,
  filename,
  language,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }, [code]);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-secondary",
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between border-b border-border px-3.5">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {filename ?? language ?? "code"}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label="Copy code"
          className="h-6 px-2 font-mono text-xs"
          leftIcon={copied ? <Check /> : <Copy />}
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto bg-surface p-4 font-mono text-xs leading-relaxed">
        <code>
          <SyntaxHighlight code={code.trim()} />
        </code>
      </pre>
    </div>
  );
}
