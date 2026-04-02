import { useLoaderData, Form } from "react-router";
import type { Route } from "./+types/admin.reports.cost-fiscal-summary";
import { requireAdmin } from "~/lib/auth-middleware.server";
import { ReportTable } from "~/components/tar/report-table";

const currency = (v: number | null) => (v != null ? `$${v.toFixed(2)}` : "-");

export async function loader({ request, context }: Route.LoaderArgs) {
  await requireAdmin(request, context);
  const url = new URL(request.url);
  const dateFrom = url.searchParams.get("date_from");
  const dateTo = url.searchParams.get("date_to");

  let sql = `
    SELECT
      r.tar_number,
      r.traveler_lname || ', ' || r.traveler_fname AS traveler,
      e.destination,
      fi.funding_source,
      COALESCE(fi.amount, 0) AS amount,
      COALESCE(oc.airfare, 0) + COALESCE(oc.lodging, 0) + COALESCE(oc.meals, 0) + COALESCE(oc.rental_car, 0) + COALESCE(oc.misc, 0) AS total_cost
    FROM tar_requests r
    LEFT JOIN tar_fiscal_impact fi ON fi.request_id = r.id
    LEFT JOIN tar_other_costs oc ON oc.request_id = r.id
    LEFT JOIN tar_events e ON e.request_id = r.id
    WHERE 1=1
  `;
  const bindings: string[] = [];

  if (dateFrom) {
    sql += ` AND fi.fiscal_year >= ?`;
    bindings.push(dateFrom);
  }
  if (dateTo) {
    sql += ` AND fi.fiscal_year <= ?`;
    bindings.push(dateTo);
  }

  sql += ` ORDER BY r.tar_number`;

  const { results } = await context.cloudflare.env.TAR_DB.prepare(sql)
    .bind(...bindings)
    .all();

  return { rows: results ?? [], dateFrom, dateTo };
}

export default function CostFiscalSummaryReport() {
  const { rows, dateFrom, dateTo } = useLoaderData<typeof loader>();

  const columns = [
    { key: "tar_number", label: "TAR #" },
    { key: "traveler", label: "Traveler" },
    { key: "destination", label: "Destination" },
    { key: "funding_source", label: "Funding Source" },
    { key: "amount", label: "Amount", align: "right" as const },
    { key: "total_cost", label: "Total Cost", align: "right" as const },
  ];

  const formatted = rows.map((r: any) => ({
    tar_number: r.tar_number ?? "-",
    traveler: r.traveler ?? "-",
    destination: r.destination ?? "-",
    funding_source: r.funding_source ?? "-",
    amount: currency(r.amount),
    total_cost: currency(r.total_cost),
  }));

  const totals = {
    tar_number: "Total",
    traveler: "",
    destination: "",
    funding_source: "",
    amount: currency(rows.reduce((s: number, r: any) => s + (r.amount ?? 0), 0)),
    total_cost: currency(rows.reduce((s: number, r: any) => s + (r.total_cost ?? 0), 0)),
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Fiscal Summary</h2>
      <Form method="get" className="flex gap-4 items-end print:hidden">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year From</label>
          <input
            type="date"
            name="date_from"
            defaultValue={dateFrom ?? ""}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year To</label>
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
      <ReportTable title="Fiscal Summary" columns={columns} rows={formatted} totals={totals} />
    </div>
  );
}
