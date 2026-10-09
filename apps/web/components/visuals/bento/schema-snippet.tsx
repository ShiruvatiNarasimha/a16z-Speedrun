import { landing } from "@/content/landing";

const { table, columns } = landing.product.cards.warehouse;

export function SchemaSnippet() {
  return (
    <div className="overflow-hidden rounded-card border border-hairline-strong bg-paper font-mono text-[13px]">
      <p className="border-b border-hairline px-4 py-2.5 text-fg">{table}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-1.5 px-4 py-3">
        {columns.map((column) => (
          <div key={column.name} className="contents">
            <dt className="text-fg">{column.name}</dt>
            <dd className="text-fg-muted">{column.type}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
