import type { Metadata } from "next";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from "@risewise/pine-ui";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";
import { PreviewFrame } from "../../../components/preview-frame";

export const metadata: Metadata = {
  title: "Quick start",
};

const TOC = [
  { id: "installation", label: "Installation" },
  { id: "theme-setup", label: "Theme setup" },
  { id: "tailwind-setup", label: "Tailwind setup" },
  { id: "first-component", label: "Render a component" },
  { id: "dark-mode", label: "Dark mode" },
];

const QUICK_START_EXAMPLE = `import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@risewise/pine-ui";

export function WorkspaceCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Relay workspace</CardTitle>
          <Badge variant="accent" dot>energized</Badge>
        </div>
        <CardDescription>
          Create a schematic sheet using Piné UI primitives.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sheet-title" variant="mono">Sheet title</Label>
          <Input id="sheet-title" defaultValue="Control Panel 01" />
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="outline" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Create sheet</Button>
        </div>
      </CardContent>
    </Card>
  );
}`;

export default function QuickStartPage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Quick start
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          A quick guide to installing Piné UI, loading its semantic Tailwind
          theme tokens, and rendering your first accessible component powered by
          Base UI.
        </p>
      </header>

      <section id="installation" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Installation
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Install <code className="font-mono text-xs text-foreground">@risewise/pine-ui</code>{" "}
          alongside its peer dependencies{" "}
          <code className="font-mono text-xs text-foreground">@base-ui/react</code>{" "}
          and{" "}
          <code className="font-mono text-xs text-foreground">lucide-react</code>.
        </p>
        <CodeBlock
          filename="terminal"
          code={`pnpm add @risewise/pine-ui @base-ui/react lucide-react`}
        />
      </section>

      <section id="theme-setup" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Theme setup
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Import the Piné UI theme stylesheet once in your global CSS file. Light
          mode is active by default on{" "}
          <code className="font-mono text-xs text-foreground">:root</code>, and
          dark mode activates whenever{" "}
          <code className="font-mono text-xs text-foreground">.dark</code> is
          applied to an ancestor element.
        </p>
        <CodeBlock
          filename="app/globals.css"
          code={`@import "@risewise/pine-ui/theme.css";`}
        />
      </section>

      <section id="tailwind-setup" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Tailwind setup
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Piné UI maps every semantic CSS variable inside{" "}
          <code className="font-mono text-xs text-foreground">@theme inline</code>{" "}
          so standard utilities like{" "}
          <code className="font-mono text-xs text-foreground">bg-primary</code>,{" "}
          <code className="font-mono text-xs text-foreground">text-foreground</code>,{" "}
          <code className="font-mono text-xs text-foreground">border-border</code>, and{" "}
          <code className="font-mono text-xs text-foreground">ring-ring</code>{" "}
          work automatically without hardcoded colors.
        </p>
        <CodeBlock
          filename="app/globals.css"
          code={`@import "@risewise/pine-ui/theme.css";

/* Ensure Tailwind scans Piné UI component classes */
@source "../node_modules/@risewise/pine-ui/dist/**/*.{js,mjs}";`}
        />
      </section>

      <section id="first-component" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Render a component
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Import components directly from the package root. All interactive
          primitives inherit keyboard navigation, focus management, and ARIA
          semantics from Base UI.
        </p>
        <PreviewFrame title="Live example" code={QUICK_START_EXAMPLE}>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Relay workspace</CardTitle>
                <Badge variant="accent" dot>
                  energized
                </Badge>
              </div>
              <CardDescription>
                Create a schematic sheet using Piné UI primitives.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="qs-name" variant="mono">
                  Sheet title
                </Label>
                <Input id="qs-name" defaultValue="Control Panel 01" />
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
                <Button variant="primary" size="sm">
                  Create sheet
                </Button>
              </div>
            </CardContent>
          </Card>
        </PreviewFrame>
        <CodeBlock
          filename="app/workspace-card.tsx"
          code={`import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@risewise/pine-ui";

export function WorkspaceCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Relay workspace</CardTitle>
          <Badge variant="accent" dot>energized</Badge>
        </div>
        <CardDescription>
          Create a schematic sheet using Piné UI primitives.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sheet-title" variant="mono">Sheet title</Label>
          <Input id="sheet-title" defaultValue="Control Panel 01" />
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="outline" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Create sheet</Button>
        </div>
      </CardContent>
    </Card>
  );
}`}
        />
      </section>

      <section id="dark-mode" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Dark mode
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Toggle the <code className="font-mono text-xs text-foreground">dark</code>{" "}
          class on{" "}
          <code className="font-mono text-xs text-foreground">document.documentElement</code>{" "}
          or wrap any subtree in a container with{" "}
          <code className="font-mono text-xs text-foreground">className=&quot;dark&quot;</code>.
        </p>
        <CodeBlock
          filename="theme-toggle.tsx"
          code={`"use client";

import * as React from "react";
import { Button } from "@risewise/pine-ui";

export function ThemeToggle() {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <Button variant="outline" size="sm" onClick={() => setDark((d) => !d)}>
      {dark ? "Switch to light" : "Switch to dark"}
    </Button>
  );
}`}
        />
      </section>
    </DocsShell>
  );
}
