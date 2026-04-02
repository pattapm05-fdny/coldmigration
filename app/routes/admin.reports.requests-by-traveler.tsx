import { useLoaderData, Form } from "react-router";
import type { Route } from "./+types/admin.reports.requests-by-traveler";
import { requireAdmin } from "~/lib/auth-middleware.server";
import { ReportTable } from "~/components/tar/report-table";

export async function loader({ request, context }: Route.LoaderArgs) {
  await requireAdmin(request, context);
  const url = new URL(request.url);
  const dateFrom = url.searchParams.get("date_from");
  const dateTo = url.searchParams.get("date_to");

  let sql = `
    SELECT
      r.traveler_lname || ', ' || r.traveler_fname AS traveler_name,
      COUNT(*) AS request_count
    FROM tar_requests r
    WHERE 1=1
  `;
  const bindings: string[] = [];

  if (dateFrom) {
    sql += ` AND r.created_at >= ?`;
    bindings.push(dateFrom);
  }
  if (dateTo) {
    sql += ` AND r.created_at <= ?`;
    bindings.push(dateTo);
  }

  sql += ` GROUP BY r.traveler_lname, r.traveler_fname ORDER BY r.traveler_lname, r.traveler_fname`;

  const { results } = await context.cloudflare.env.TAR_DB.prepare(sql)
    .bind(...bindings)
    .all();

  return { rows: results ?? [], dateFrom, dateTo };
}

export default function RequestsByTravelerReport() {
  const { rows, dateFrom, dateTo } = useLoaderData<typeof loader>();

  const columns = [
    { key: "traveler_name", label: "Traveler Name" },
    { key: "request_count", label: "# Requests", align: "right" as const },
  ];

  const totals = {
    traveler_name: "Total",
    request_count: rows.reduce((s: number, r: any) => s + (r.request_count ?? 0), 0),
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Requests by Traveler</h2>
      <Form method="get" className="flex gap-4 items-end print:hidden">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date From</label>
          <input
            type="date"
            name="date_from"
            defaultValue={dateFrom ?? ""}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date To</label>
          <input
            type="date"
            name="date_to"
            defaultValue={dateTo ?? ""}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <button
          type="submit"
          className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          Filter
        </button>
      </Form>
      <ReportTable title="Requests by Traveler" columns={columns} rows={rows as any} totals={totals} />
    </div>
  );
}
