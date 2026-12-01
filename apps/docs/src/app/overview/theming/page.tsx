import type { Metadata } from "next";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";

export const metadata: Metadata = {
  title: "Theme & Tailwind",
};

const TOKENS = [
  { name: "--background", light: "#FFFFFF", dark: "#070707", utility: "bg-background" },
  { name: "--foreground", light: "#0F0F0F", dark: "#F5F5F5", utility: "text-foreground" },
  { name: "--surface", light: "#FFFFFF", dark: "#0F0F0F", utility: "bg-surface" },
  { name: "--primary", light: "#0F0F0F", dark: "#FFFFFF", utility: "bg-primary" },
  { name: "--primary-foreground", light: "#FFFFFF", dark: "#0A0A0A", utility: "text-primary-foreground" },
  { name: "--secondary", light: "#F0F0F0", dark: "rgba(255,255,255,0.10)", utility: "bg-secondary" },
  { name: "--muted", light: "#F7F7F7", dark: "rgba(255,255,255,0.05)", utility: "bg-muted" },
  { name: "--muted-foreground", light: "#5A5A5A", dark: "#A1A1A1", utility: "text-muted-foreground" },
  { name: "--subtle-foreground", light: "#A3A3A3", dark: "#7A7A7A", utility: "text-subtle-foreground" },
  { name: "--accent", light: "#FEF3C7", dark: "rgba(245,158,11,0.15)", utility: "bg-accent" },
  { name: "--accent-foreground", light: "#B45309", dark: "#FCD34D", utility: "text-accent-foreground" },
  { name: "--destructive", light: "#DC2626", dark: "#F87171", utility: "text-destructive" },
  { name: "--success", light: "#10B981", dark: "#10B981", utility: "bg-success" },
  { name: "--info", light: "#2563EB", dark: "#60A5FA", utility: "text-info" },
  { name: "--border", light: "#E5E5E5", dark: "rgba(255,255,255,0.15)", utility: "border-border" },
  { name: "--border-strong", light: "#D4D4D4", dark: "rgba(255,255,255,0.25)", utility: "border-border-strong" },
  { name: "--input", light: "#E5E5E5", dark: "rgba(255,255,255,0.10)", utility: "border-input" },
  { name: "--ring", light: "#A3A3A3", dark: "rgba(255,255,255,0.25)", utility: "ring-ring" },
];

const TOC = [
  { id: "semantic-tokens", label: "Semantic tokens" },
  { id: "overriding-tokens", label: "Overriding tokens" },
];

export default function ThemingPage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Theme &amp; Tailwind
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          All Piné UI colors, radii, typography, and shadows are defined as
          semantic CSS custom properties extracted from the RelayFlow design
          system and mapped via Tailwind CSS{" "}
          <code className="font-mono text-xs text-foreground">@theme inline</code>.
        </p>
      </header>

      <section id="semantic-tokens" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Semantic tokens
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-secondary">
                <th className="px-4 py-2.5 font-mono uppercase tracking-wider text-muted-foreground">
                  Token
                </th>
                <th className="px-4 py-2.5 font-mono uppercase tracking-wider text-muted-foreground">
                  Light
                </th>
                <th className="px-4 py-2.5 font-mono uppercase tracking-wider text-muted-foreground">
                  Dark
                </th>
                <th className="px-4 py-2.5 font-mono uppercase tracking-wider text-muted-foreground">
                  Utility
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TOKENS.map((t) => (
                <tr key={t.name}>
                  <td className="px-4 py-2.5 font-mono text-foreground whitespace-nowrap">
                    {t.name}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-4 shrink-0 rounded-xs border border-border-strong"
                        style={{ backgroundColor: t.light }}
                      />
                      <span>{t.light}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-4 shrink-0 rounded-xs border border-border-strong"
                        style={{ backgroundColor: t.dark }}
                      />
                      <span>{t.dark}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap">
                    {t.utility}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="overriding-tokens" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Overriding tokens
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Override any semantic variable after importing{" "}
          <code className="font-mono text-xs text-foreground">@risewise/pine-ui/theme.css</code>{" "}
          to adapt the palette or radius scale to your application.
        </p>
        <CodeBlock
          filename="app/globals.css"
          code={`@import "@risewise/pine-ui/theme.css";

:root {
  --radius-md: 0.375rem;
  --accent-foreground: #d97706;
}`}
        />
      </section>
    </DocsShell>
  );
}
