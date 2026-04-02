import { useLoaderData, Form } from "react-router";
import type { Route } from "./+types/admin.reports.cost-master";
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
      ti.departure_date,
      COALESCE(oc.airfare, 0) AS airfare,
      COALESCE(oc.lodging, 0) AS lodging,
      COALESCE(oc.meals, 0) AS meals,
      COALESCE(oc.rental_car, 0) AS rental_car,
      COALESCE(oc.mileage, 0) AS mileage,
      COALESCE(oc.tolls, 0) AS tolls,
      COALESCE(oc.parking, 0) AS parking,
      COALESCE(oc.registration, 0) AS registration,
      COALESCE(oc.misc, 0) AS misc,
      COALESCE(oc.airfare, 0) + COALESCE(oc.lodging, 0) + COALESCE(oc.meals, 0) + COALESCE(oc.rental_car, 0) + COALESCE(oc.mileage, 0) + COALESCE(oc.tolls, 0) + COALESCE(oc.parking, 0) + COALESCE(oc.registration, 0) + COALESCE(oc.misc, 0) AS total
    FROM tar_requests r
    LEFT JOIN tar_events e ON e.request_id = r.id
    LEFT JOIN tar_other_costs oc ON oc.request_id = r.id
    LEFT JOIN tar_travel_info ti ON ti.request_id = r.id
    WHERE 1=1
  `;
  const bindings: string[] = [];

  if (dateFrom) {
    sql += ` AND ti.departure_date >= ?`;
    bindings.push(dateFrom);
  }
  if (dateTo) {
    sql += ` AND ti.departure_date <= ?`;
    bindings.push(dateTo);
  }

  sql += ` ORDER BY r.tar_number`;

  const { results } = await context.cloudflare.env.TAR_DB.prepare(sql)
    .bind(...bindings)
    .all();

  return { rows: results ?? [], dateFrom, dateTo };
}

export default function CostMasterReport() {
  const { rows, dateFrom, dateTo } = useLoaderData<typeof loader>();

  const costKeys = ["airfare", "lodging", "meals", "rental_car", "mileage", "tolls", "parking", "registration", "misc"] as const;

  const columns = [
    { key: "tar_number", label: "TAR #" },
    { key: "traveler", label: "Traveler" },
    { key: "destination", label: "Destination" },
    { key: "departure_date", label: "Departure" },
    { key: "airfare", label: "Airfare", align: "right" as const },
    { key: "lodging", label: "Lodging", align: "right" as const },
    { key: "meals", label: "Meals", align: "right" as const },
    { key: "rental_car", label: "Rental Car", align: "right" as const },
    { key: "mileage", label: "Mileage", align: "right" as const },
    { key: "tolls", label: "Tolls", align: "right" as const },
    { key: "parking", label: "Parking", align: "right" as const },
    { key: "registration", label: "Registration", align: "right" as const },
    { key: "misc", label: "Misc", align: "right" as const },
    { key: "total", label: "Total", align: "right" as const },
  ];

  const formatted = rows.map((r: any) => ({
    tar_number: r.tar_number ?? "-",
    traveler: r.traveler ?? "-",
    destination: r.destination ?? "-",
    departure_date: r.departure_date ?? "-",
    ...Object.fromEntries(costKeys.map((k) => [k, currency(r[k])])),
    total: currency(r.total),
  }));

  const totals: Record<string, unknown> = {
    tar_number: "Total",
    traveler: "",
    destination: "",
    departure_date: "",
    ...Object.fromEntries(
      costKeys.map((k) => [k, currency(rows.reduce((s: number, r: any) => s + (r[k] ?? 0), 0))])
    ),
    total: currency(rows.reduce((s: number, r: any) => s + (r.total ?? 0), 0)),
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Master Cost Report</h2>
      <Form method="get" className="flex gap-4 items-end print:hidden">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departure From</label>
          <input
            type="date"
            name="date_from"
            defaultValue={dateFrom ?? ""}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departure To</label>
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
      <ReportTable title="Master Cost Report" columns={columns} rows={formatted} totals={totals} />
    </div>
  );
}
