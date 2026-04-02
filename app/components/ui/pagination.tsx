import { Link, useSearchParams } from "react-router";

export function Pagination({
  total,
  pageSize,
  currentPage,
}: {
  total: number;
  pageSize: number;
  currentPage: number;
}) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const [searchParams] = useSearchParams();

  function pageLink(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    return `?${params.toString()}`;
  }

  const pages: number[] = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav className="flex items-center justify-between border-t border-gray-200 px-2 py-3">
      <p className="text-sm text-gray-700">
        Showing {(currentPage - 1) * pageSize + 1} to{" "}
        {Math.min(currentPage * pageSize, total)} of {total} results
      </p>
      <div className="flex gap-1">
        {currentPage > 1 && (
          <Link
            to={pageLink(currentPage - 1)}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-50"
          >
            Previous
          </Link>
        )}
        {start > 1 && (
          <>
            <Link to={pageLink(1)} className="px-3 py-1 text-sm border rounded hover:bg-gray-50">
              1
            </Link>
            {start > 2 && <span className="px-2 py-1 text-gray-400">...</span>}
          </>
        )}
        {pages.map((p) => (
          <Link
            key={p}
            to={pageLink(p)}
            className={`px-3 py-1 text-sm border rounded ${
              p === currentPage ? "bg-blue-600 text-white border-blue-600" : "hover:bg-gray-50"
            }`}
          >
            {p}
          </Link>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="px-2 py-1 text-gray-400">...</span>}
            <Link to={pageLink(totalPages)} className="px-3 py-1 text-sm border rounded hover:bg-gray-50">
              {totalPages}
            </Link>
          </>
        )}
        {currentPage < totalPages && (
          <Link
            to={pageLink(currentPage + 1)}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-50"
          >
            Next
          </Link>
        )}
      </div>
    </nav>
  );
}
