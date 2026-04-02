import { useLoaderData, Link } from "react-router";
import type { Route } from "./+types/admin._index";
import { listRequests } from "~/lib/db.server";
import { DataTable, type Column } from "~/components/ui/data-table";
import { Pagination } from "~/components/ui/pagination";
import { StatusBadge } from "~/components/ui/status-badge";
import type { TarRequest } from "~/types/tar";

type Row = TarRequest & { destination: string | null; date_depart: string | null };

export async function loader({ request, context }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const status = url.searchParams.get("status") || undefined;
  const sortField = url.searchParams.get("sortField") || "DTE";
  const sortDir = (url.searchParams.get("sortDir") || "DESC") as "ASC" | "DESC";
  const page = Number(url.searchParams.get("page")) || 1;

  const result = await listRequests(context.cloudflare.env.TAR_DB, {
    status,
    sortField,
    sortDir,
    page,
    pageSize: 15,
  });

  return { rows: result.rows, total: result.total, page, sortField, sortDir, status };
}

export default function AdminDashboard() {
  const { rows, total, page, sortField, sortDir, status } = useLoaderData<typeof loader>();

  const columns: Column<Row>[] = [
    {
      key: "tar_number",
      label: "Req. ID",
      sortKey: "RQI",
      width: "100px",
      align: "center",
      render: (row) => (
        <Link to={`/admin/request/${row.id}`} className="text-blue-600 hover:text-blue-500">
          {row.tar_number || `#${row.id}`}
        </Link>
      ),
    },
    {
      key: "requester",
      label: "Requester",
      sortKey: "RQR",
      render: (row) => `${row.traveler_lname}, ${row.traveler_fname}`,
    },
    { key: "destination", label: "Destination" },
    { key: "date_depart", label: "Departure", sortKey: "DTE", align: "center" },
    {
      key: "status",
      label: "Status",
      sortKey: "STS",
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Options",
      align: "center",
      render: (row) => (
        <div className="flex gap-2 justify-center">
          <Link to={`/admin/request/${row.id}`} className="text-sm text-blue-600 hover:text-blue-500">View</Link>
          <Link to={`/admin/request/${row.id}/status`} className="text-sm text-blue-600 hover:text-blue-500">Status</Link>
          <Link to={`/admin/request/${row.id}/print`} className="text-sm text-blue-600 hover:text-blue-500" target="_blank">Print</Link>
        </div>
      ),
    },
  ];

  const statuses = ["", "Draft", "Submitted", "Under Review", "Approved", "Denied", "Returned", "Receipts Received", "Vouchers Submitted", "Reimbursement", "Closed", "Cancelled"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Travel Approval Requests</h2>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">Sort By:</label>
          <select
            value={status || ""}
            onChange={(e) => {
              const params = new URLSearchParams(window.location.search);
              if (e.target.value) params.set("status", e.target.value);
              else params.delete("status");
              params.set("page", "1");
              window.location.search = params.toString();
            }}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s || "All Statuses"}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-600">{total} record(s) found</p>

      <DataTable<Row>
        columns={columns}
        rows={rows}
        currentSort={sortField}
        currentDir={sortDir}
      />

      <Pagination total={total} pageSize={15} currentPage={page} />
    </div>
  );
}
