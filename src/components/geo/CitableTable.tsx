type Column = { readonly key: string; readonly label: string };
type Row = Readonly<Record<string, string>>;

export function CitableTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly Column[];
  rows: readonly Row[];
}) {
  return (
    <div className="mt-12 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="mb-4 text-left font-serif text-xl text-foreground">{caption}</caption>
        <thead>
          <tr className="border-b border-brass/40">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="px-4 py-3 text-xs uppercase tracking-[0.16em] text-brass font-normal"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border align-top">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-4 text-muted-foreground leading-relaxed">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
