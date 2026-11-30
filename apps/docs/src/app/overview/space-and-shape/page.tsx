import type { Metadata } from "next";
import { DocsShell } from "../../../components/docs-shell";

export const metadata: Metadata = {
  title: "Radius, Space & Shape",
};

const SPACING_SCALE = [
  { token: "space-1", px: "4px", barClass: "w-1" },
  { token: "space-2", px: "8px", barClass: "w-2" },
  { token: "space-3", px: "12px", barClass: "w-3" },
  { token: "space-4", px: "16px", barClass: "w-4" },
  { token: "space-5", px: "20px", barClass: "w-5" },
  { token: "space-6", px: "24px", barClass: "w-6" },
  { token: "space-8", px: "32px", barClass: "w-8" },
  { token: "space-10", px: "40px", barClass: "w-10" },
  { token: "space-12", px: "48px", barClass: "w-12" },
  { token: "space-16", px: "64px", barClass: "w-16" },
];

const RADIUS_SCALE = [
  { token: "--radius-xs", label: "xs", value: "4px", className: "rounded-xs", usage: "Checkboxes, micro controls" },
  { token: "--radius-sm", label: "sm", value: "6px", className: "rounded-sm", usage: "Badges, compact pills" },
  { token: "--radius-md", label: "md", value: "8px", className: "rounded-md", usage: "Buttons, inputs, selects" },
  { token: "--radius-lg", label: "lg", value: "10px", className: "rounded-lg", usage: "Segmented tabs, toolbars" },
  { token: "--radius-xl", label: "xl", value: "12px", className: "rounded-xl", usage: "Cards, panels, dialogs" },
  { token: "--radius-2xl", label: "2xl", value: "16px", className: "rounded-2xl", usage: "Feature containers" },
  { token: "--radius-full", label: "full", value: "9999px", className: "rounded-full", usage: "Switches, circular pills" },
];

const DENSITY_SPECS = [
  { key: "Panel padding", value: "24px (p-6)" },
  { key: "Control height", value: "28px (sm) · 32px (md) · 36px (lg)" },
  { key: "Row height", value: "32px / 40px" },
  { key: "Hairline border", value: "1px border-border" },
];

const ELEVATIONS = [
  {
    name: "FLAT",
    token: "shadow-flat",
    usage: "Border only. Panels, cards, sheets, and toolbars.",
    className: "shadow-flat bg-background",
  },
  {
    name: "RAISED",
    token: "shadow-raised",
    usage: "Dropdown menus, popovers, selects, and floating toolbars.",
    className: "shadow-raised bg-surface",
  },
  {
    name: "OVERLAY",
    token: "shadow-overlay",
    usage: "Dialogs, modals, command palettes, and toasts.",
    className: "shadow-overlay bg-surface",
  },
];

const TOC = [
  { id: "radius-scale", label: "Radius scale" },
  { id: "spacing-scale", label: "Spacing scale" },
  { id: "density", label: "Grid & density" },
  { id: "elevation", label: "Elevation & shadows" },
];

export default function SpaceAndShapePage() {
  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Overview
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          Radius, Space &amp; Shape
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Built on a 4px base grid, 8px rhythm, small radii by default, and
          quiet border-first elevation levels from the RelayFlow design system.
        </p>
      </header>

      <section id="radius-scale" className="scroll-mt-20 space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-medium tracking-tight text-foreground">
            Radius scale
          </h2>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Small by default
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RADIUS_SCALE.map((r) => (
            <div
              key={r.token}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-foreground">
                  {r.label}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {r.value}
                </span>
              </div>
              <div
                aria-hidden="true"
                className={`h-12 w-full border border-border-strong bg-secondary ${r.className}`}
              />
              <p className="text-xs text-muted-foreground">{r.usage}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="spacing-scale" className="scroll-mt-20 space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-medium tracking-tight text-foreground">
            Spacing scale
          </h2>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            4px base · 8px rhythm
          </span>
        </div>
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {SPACING_SCALE.map((s) => (
            <div
              key={s.token}
              className="grid grid-cols-[100px_56px_1fr] items-center gap-4 px-4 py-2.5 text-xs"
            >
              <span className="font-mono text-foreground">{s.token}</span>
              <span className="font-mono text-muted-foreground">{s.px}</span>
              <div className="flex items-center">
                <span
                  aria-hidden="true"
                  className={`h-2.5 rounded-xs bg-primary ${s.barClass}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="density" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Grid &amp; density
        </h2>
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {DENSITY_SPECS.map((row) => (
            <div
              key={row.key}
              className="flex items-center justify-between px-4 py-3 text-xs"
            >
              <span className="text-muted-foreground">{row.key}</span>
              <span className="font-mono text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="elevation" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Elevation &amp; shadows
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {ELEVATIONS.map((el) => (
            <div
              key={el.name}
              className={`rounded-xl border border-border p-5 space-y-2 ${el.className}`}
            >
              <p className="font-mono text-xs font-medium tracking-wider text-foreground">
                {el.name}
              </p>
              <p className="font-mono text-xs text-subtle-foreground">
                {el.token}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground pt-1">
                {el.usage}
              </p>
            </div>
          ))}
        </div>
      </section>
    </DocsShell>
  );
}
