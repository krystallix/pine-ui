import type { Metadata } from "next";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";

export const metadata: Metadata = {
  title: "Customization",
};

const TOC = [
  { id: "classname-overrides", label: "className overrides" },
  { id: "state-callbacks", label: "Base UI state callbacks" },
  { id: "render-composition", label: "Composition with render" },
];

export default function CustomizationPage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Customization
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Every Piné UI component merges consumer classes through{" "}
          <code className="font-mono text-xs text-foreground">cn()</code>{" "}
          (<code className="font-mono text-xs text-foreground">clsx</code> +{" "}
          <code className="font-mono text-xs text-foreground">tailwind-merge</code>)
          so Tailwind overrides are predictable and conflict-free.
        </p>
      </header>

      <section id="classname-overrides" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          className overrides
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Pass standard Tailwind utility classes to{" "}
          <code className="font-mono text-xs text-foreground">className</code>{" "}
          to adjust layout, spacing, or surface styling on any component.
        </p>
        <CodeBlock
          filename="custom-button.tsx"
          code={`import { Button } from "@risewise/pine-ui";

export function FullWidthAction() {
  return (
    <Button variant="primary" className="w-full justify-between px-4">
      <span>Deploy configuration</span>
      <span className="font-mono text-xs opacity-70">Enter</span>
    </Button>
  );
}`}
        />
      </section>

      <section id="state-callbacks" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Base UI state callbacks
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Components wrapping Base UI primitives accept both string and function{" "}
          <code className="font-mono text-xs text-foreground">className</code>{" "}
          props so you can style directly from Base UI component state.
        </p>
        <CodeBlock
          filename="stateful-tab.tsx"
          code={`import { TabsTrigger } from "@risewise/pine-ui";

<TabsTrigger
  value="simulate"
  className={(state) => (state.active ? "font-semibold" : "opacity-80")}
>
  Simulate
</TabsTrigger>`}
        />
      </section>

      <section id="render-composition" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Composition with render
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use Base UI&apos;s{" "}
          <code className="font-mono text-xs text-foreground">render</code> prop
          to compose Piné UI triggers and buttons with Next.js{" "}
          <code className="font-mono text-xs text-foreground">Link</code> or
          custom elements.
        </p>
        <CodeBlock
          filename="link-button.tsx"
          code={`import Link from "next/link";
import { Button } from "@risewise/pine-ui";

export function DocsLink() {
  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href="/overview/quick-start" />}
    >
      Read documentation
    </Button>
  );
}`}
        />
      </section>
    </DocsShell>
  );
}
