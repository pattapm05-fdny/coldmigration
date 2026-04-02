import { Link, useSearchParams } from "react-router";

export interface Column<T> {
  key: string;
  label: string;
  sortKey?: string;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
  width?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  basePath,
  currentSort,
  currentDir,
}: {
  columns: Column<T>[];
  rows: T[];
  basePath?: string;
  currentSort?: string;
  currentDir?: string;
}) {
  const [searchParams] = useSearchParams();

  function sortLink(sortKey: string) {
    const params = new URLSearchParams(searchParams);
    params.set("sortField", sortKey);
    params.set("sortDir", currentSort === sortKey && currentDir === "ASC" ? "DESC" : "ASC");
    params.set("page", "1");
    return `?${params.toString()}`;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 ${
                  col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : "text-left"
                }`}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.sortKey ? (
                  <Link to={sortLink(col.sortKey)} className="hover:text-gray-700 inline-flex items-center gap-1">
                    {col.label}
                    {currentSort === col.sortKey && (
                      <span>{currentDir === "ASC" ? "\u2191" : "\u2193"}</span>
                    )}
                  </Link>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-sm text-gray-500">
                No records found
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3 text-sm text-gray-700 ${
                      col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : ""
                    }`}
                  >
                    {col.render ? col.render(row) : (row[col.key] as React.ReactNode) ?? ""}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
