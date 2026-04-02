import { Form, useLoaderData, Link } from "react-router";
import type { Route } from "./+types/admin.search";
import { listRequests } from "~/lib/db.server";
import { DataTable, type Column } from "~/components/ui/data-table";
import { Pagination } from "~/components/ui/pagination";
import { StatusBadge } from "~/components/ui/status-badge";
import type { TarRequest } from "~/types/tar";

type Row = TarRequest & { destination: string | null; date_depart: string | null };

export async function loader({ request, context }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const lname = url.searchParams.get("lname") || undefined;
  const prepLname = url.searchParams.get("prepLname") || undefined;
  const page = Number(url.searchParams.get("page")) || 1;

  if (!lname && !prepLname) {
    return { rows: [] as Row[], total: 0, page: 1, lname: "", prepLname: "" };
  }

  const result = await listRequests(context.cloudflare.env.TAR_DB, {
    lname,
    prepLname,
    page,
    pageSize: 15,
    sortField: "DTE",
    sortDir: "DESC",
  });

  return { rows: result.rows, total: result.total, page, lname: lname || "", prepLname: prepLname || "" };
}

export default function AdminSearchPage() {
  const { rows, total, page, lname, prepLname } = useLoaderData<typeof loader>();

  const columns: Column<Row>[] = [
    {
      key: "tar_number",
      label: "Req. ID",
      render: (row) => (
        <Link to={`/admin/request/${row.id}`} className="text-blue-600 hover:text-blue-500">
          {row.tar_number || `#${row.id}`}
        </Link>
      ),
    },
    {
      key: "requester",
      label: "Requester",
      render: (row) => `${row.traveler_lname}, ${row.traveler_fname}`,
    },
    { key: "destination", label: "Destination" },
    { key: "date_depart", label: "Departure", align: "center" },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Search Requests</h2>
      <Form method="get" className="flex gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Traveler Last Name</label>
          <input
            name="lname"
            defaultValue={lname}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preparer Last Name</label>
          <input
            name="prepLname"
            defaultValue={prepLname}
            className="block w-48 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
          />
        </div>
        <button
          type="submit"
          className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          Search
        </button>
      </Form>

      {total > 0 && (
        <>
          <p className="text-sm text-gray-600">{total} record(s) found</p>
          <DataTable<Row> columns={columns} rows={rows} />
          <Pagination total={total} pageSize={15} currentPage={page} />
        </>
      )}
    </div>
  );
}
