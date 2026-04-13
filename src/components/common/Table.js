export default function Table({ columns = [], children }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-stone-200 text-stone-500">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-5 py-4 text-xs font-medium uppercase tracking-wide">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}