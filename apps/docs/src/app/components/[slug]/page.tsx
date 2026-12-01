import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@risewise/pine-ui";
import { CodeBlock } from "../../../components/code-block";
import { ComponentPreview } from "../../../components/component-previews";
import { DocsShell } from "../../../components/docs-shell";
import { PreviewFrame } from "../../../components/preview-frame";
import { PropsTable } from "../../../components/props-table";
import { COMPONENT_DOCS, COMPONENT_SLUGS } from "../../../lib/component-docs";

export function generateStaticParams() {
  return COMPONENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = COMPONENT_DOCS[slug];
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
  };
}

const TOC = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "props", label: "Props" },
  { id: "accessibility", label: "Accessibility" },
];

export default async function ComponentDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = COMPONENT_DOCS[slug];
  if (!doc) {
    notFound();
  }

  return (
    <DocsShell toc={TOC}>
      <header className="space-y-3 border-b border-border pb-8">
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Components
          </p>
          {doc.baseUiPrimitive ? (
            <Badge variant="neutral">{doc.baseUiPrimitive}</Badge>
          ) : null}
        </div>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">
          {doc.title}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {doc.description}
        </p>
      </header>

      <section id="preview" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Preview
        </h2>
        <PreviewFrame title={doc.title} code={doc.usageCode}>
          <ComponentPreview slug={doc.slug} />
        </PreviewFrame>
      </section>

      <section id="usage" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Usage
        </h2>
        <CodeBlock filename={`${doc.slug}.tsx`} code={doc.usageCode} />
      </section>

      <section id="props" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Props
        </h2>
        <PropsTable rows={doc.props} />
      </section>

      <section id="accessibility" className="scroll-mt-20 space-y-4">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Accessibility
        </h2>
        <ul className="space-y-2 rounded-xl border border-border bg-surface p-5 text-xs leading-relaxed text-muted-foreground">
          {doc.accessibility.map((note) => (
            <li key={note} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>
    </DocsShell>
  );
}
