import type { Metadata } from "next";
import { DocsShell } from "../../../components/docs-shell";

export const metadata: Metadata = {
  title: "Typography",
};

const TYPE_SCALE = [
  {
    role: "Display",
    meta: "56 / 60 · w600 · -1.6px",
    sample: "Piné UI",
    className: "font-sans text-5xl font-semibold leading-tight tracking-tighter text-foreground",
  },
  {
    role: "Heading 1",
    meta: "40 / 44 · w500 · -1.0px",
    sample: "Circuit workspace",
    className: "font-sans text-4xl font-medium leading-tight tracking-tight text-foreground",
  },
  {
    role: "Heading 2",
    meta: "28 / 34 · w500 · -0.6px",
    sample: "Component library",
    className: "font-sans text-2xl font-medium leading-snug tracking-tight text-foreground",
  },
  {
    role: "Heading 3",
    meta: "20 / 26 · w500 · -0.2px",
    sample: "Power sources",
    className: "font-sans text-xl font-medium leading-snug text-foreground",
  },
  {
    role: "Body",
    meta: "15 / 23 · w400 · 0",
    sample:
      "Build, wire and simulate a control panel without leaving the browser.",
    className: "font-sans text-sm leading-relaxed text-foreground",
  },
  {
    role: "Small",
    meta: "13 / 20 · w400 · 0",
    sample: "Relay 2 · Contact 7 · 1NO / 1NC · 24 V DC",
    className: "font-sans text-xs leading-relaxed text-foreground",
  },
  {
    role: "Label",
    meta: "12 / 16 · w500 · 0",
    sample: "EXPORT BOM",
    className: "font-sans text-xs font-medium text-foreground",
  },
  {
    role: "Annotation",
    meta: "10 / 14 · w500 · +1.2px",
    sample: "01 / KA1 / L1+ / 24V / SNAP 10",
    className: "font-mono text-xs font-medium tracking-wider text-muted-foreground",
  },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Mono owns the machine",
    body: "Any value a system writes or reads — net, reference, coordinate, unit, or hex token — uses JetBrains Mono.",
  },
  {
    num: "02",
    title: "One step, no ladder",
    body: "Eight sizes only. Avoid intermediate values; hierarchy comes from weight, hairline structure, and space.",
  },
  {
    num: "03",
    title: "Tight above 24px",
    body: "Display and headings use negative letter spacing while body copy and labels remain at neutral tracking.",
  },
];

const TOC = [
  { id: "font-families", label: "Font families" },
  { id: "type-scale", label: "Type scale" },
  { id: "principles", label: "Typography principles" },
];

export default function TypographyPage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Typography
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Piné UI pairs <strong className="font-medium text-foreground">Inter</strong>{" "}
          for interface chrome and prose with{" "}
          <strong className="font-medium text-foreground">JetBrains Mono</strong>{" "}
          for technical annotations, tokens, and status metadata.
        </p>
      </header>

      <section id="font-families" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Font families
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">
                Inter
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                --font-sans
              </span>
            </div>
            <p className="font-sans text-6xl font-semibold leading-none tracking-tighter text-foreground">
              Aa
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              400 · 500 · 600 — Interface chrome, headings, labels, and body
              copy.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-semibold text-foreground">
                JetBrains Mono
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                --font-mono
              </span>
            </div>
            <p className="font-mono text-4xl font-medium leading-none tracking-tight text-foreground pt-3">
              01 KA1
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground pt-2">
              400 · 500 — Tabular numerals, tokens, field annotations, and code.
            </p>
          </div>
        </div>
      </section>

      <section id="type-scale" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Type scale
        </h2>
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {TYPE_SCALE.map((row) => (
            <div
              key={row.role}
              className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr] sm:items-baseline"
            >
              <div className="space-y-0.5">
                <p className="font-mono text-xs font-medium text-foreground">
                  {row.role}
                </p>
                <p className="font-mono text-xs text-subtle-foreground">
                  {row.meta}
                </p>
              </div>
              <p className={row.className}>{row.sample}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="principles" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Typography principles
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-border bg-surface p-5 space-y-2"
            >
              <p className="font-mono text-xs tracking-wider text-accent-foreground">
                {item.num}
              </p>
              <h3 className="text-sm font-medium text-foreground">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </DocsShell>
  );
}
