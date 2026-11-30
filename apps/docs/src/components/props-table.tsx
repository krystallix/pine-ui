export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th className="px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Prop
            </th>
            <th className="px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Type
            </th>
            <th className="px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Default
            </th>
            <th className="px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.name} className="align-top">
              <td className="px-4 py-3 font-mono font-medium text-foreground whitespace-nowrap">
                {row.name}
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                {row.type}
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground whitespace-nowrap">
                {row.defaultValue ?? "-"}
              </td>
              <td className="px-4 py-3 leading-relaxed text-muted-foreground">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
