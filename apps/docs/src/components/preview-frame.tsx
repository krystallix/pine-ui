"use client";

import * as React from "react";
import { Check, Copy, Moon, Sun } from "lucide-react";
import { Button, Tabs, TabsContent, TabsList, TabsTrigger, cn } from "@risewise/pine-ui";
import { SyntaxHighlight } from "./syntax-highlight";

export interface PreviewFrameProps {
  title?: string;
  code?: string;
  children: React.ReactNode;
  className?: string;
}

export function PreviewFrame({
  title = "Interactive preview",
  code,
  children,
  className,
}: PreviewFrameProps) {
  const [darkPreview, setDarkPreview] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }, [code]);

  if (!code) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-flat">
        <div className="flex h-10 items-center justify-between border-b border-border bg-secondary px-3.5">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setDarkPreview((v) => !v)}
            className="h-6 px-2 font-mono text-xs"
            leftIcon={darkPreview ? <Sun /> : <Moon />}
          >
            {darkPreview ? "Light" : "Dark"}
          </Button>
        </div>
        <div
          className={cn(
            darkPreview && "dark",
            "flex min-h-40 items-center justify-center bg-background p-8 text-foreground transition-colors",
            className,
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <Tabs
      defaultValue="preview"
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-flat"
    >
      <div className="flex h-11 items-center justify-between border-b border-border bg-secondary px-3">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setDarkPreview((v) => !v)}
            className="h-6 px-2 font-mono text-xs"
            leftIcon={darkPreview ? <Sun /> : <Moon />}
          >
            {darkPreview ? "Light" : "Dark"}
          </Button>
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
      </div>

      <TabsContent value="preview" className="mt-0">
        <div
          className={cn(
            darkPreview && "dark",
            "flex min-h-44 items-center justify-center bg-background p-8 text-foreground transition-colors",
            className,
          )}
        >
          {children}
        </div>
      </TabsContent>

      <TabsContent value="code" className="mt-0">
        <pre className="overflow-x-auto bg-surface p-5 font-mono text-xs leading-relaxed">
          <code>
            <SyntaxHighlight code={code.trim()} />
          </code>
        </pre>
      </TabsContent>
    </Tabs>
  );
}
