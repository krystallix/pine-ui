import type { Metadata } from "next";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";

export const metadata: Metadata = {
  title: "Next.js App Router",
};

const TOC = [
  { id: "root-layout", label: "Root layout" },
  { id: "client-components", label: "Client components" },
  { id: "complete-example", label: "Complete page example" },
];

export default function NextJsPage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Next.js App Router
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Piné UI works out of the box with the Next.js App Router, Tailwind CSS
          v4, and React Server Components.
        </p>
      </header>

      <section id="root-layout" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Root layout
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Load <code className="font-mono text-xs text-foreground">Inter</code>{" "}
          and{" "}
          <code className="font-mono text-xs text-foreground">
            JetBrains Mono
          </code>{" "}
          in{" "}
          <code className="font-mono text-xs text-foreground">
            app/layout.tsx
          </code>{" "}
          and import{" "}
          <code className="font-mono text-xs text-foreground">globals.css</code>{" "}
          containing{" "}
          <code className="font-mono text-xs text-foreground">
            @import &quot;@risewise/pine-ui/theme.css&quot;;
          </code>
          .
        </p>
        <CodeBlock
          filename="app/layout.tsx"
          code={`import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={\`\${inter.variable} \${mono.variable}\`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}`}
        />
      </section>

      <section id="client-components" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Client components
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Presentational components like{" "}
          <code className="font-mono text-xs text-foreground">Card</code>,{" "}
          <code className="font-mono text-xs text-foreground">Badge</code>, and{" "}
          <code className="font-mono text-xs text-foreground">Label</code> can
          render in Server Components. Add{" "}
          <code className="font-mono text-xs text-foreground">
            &quot;use client&quot;
          </code>{" "}
          to files that use interactive state or event handlers with{" "}
          <code className="font-mono text-xs text-foreground">Dialog</code>,{" "}
          <code className="font-mono text-xs text-foreground">Select</code>,{" "}
          <code className="font-mono text-xs text-foreground">Tabs</code>, or{" "}
          <code className="font-mono text-xs text-foreground">Switch</code>.
        </p>
      </section>

      <section id="complete-example" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Complete page example
        </h2>
        <CodeBlock
          filename="app/settings/page.tsx"
          code={`"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch,
} from "@risewise/pine-ui";

export default function SettingsPage() {
  const [snapToGrid, setSnapToGrid] = React.useState(true);

  return (
    <main className="mx-auto max-w-md py-12">
      <Card>
        <CardHeader>
          <CardTitle>Workspace preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="workspace" variant="mono">
              Workspace name
            </Label>
            <Input id="workspace" defaultValue="Control Panel 01" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="snap">Snap to 10px grid</Label>
            <Switch
              id="snap"
              checked={snapToGrid}
              onCheckedChange={setSnapToGrid}
            />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="primary" size="sm">
            Save changes
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}`}
        />
      </section>
    </DocsShell>
  );
}
