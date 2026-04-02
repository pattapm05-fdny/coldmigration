import { useLoaderData, Link } from "react-router";
import type { Route } from "./+types/admin.request.$id._index";
import { getFullRequest } from "~/lib/db.server";
import { requireAdmin } from "~/lib/auth-middleware.server";
import { RequestSummary } from "~/components/tar/request-summary";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  const session = await requireAdmin(request, context);
  const requestId = Number(params.id);
  const data = await getFullRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!data) throw new Response("Not found", { status: 404 });
  return { data, isFullAdmin: session.role === "admin" };
}

export default function AdminRequestView() {
  const { data, isFullAdmin } = useLoaderData<typeof loader>();
  const basePath = `/admin/request/${data.request.id}`;

  return (
    <div className="space-y-6">
      <div className="flex gap-3 justify-end">
        <Link to="/admin" className="text-sm text-blue-600 hover:text-blue-500">
          Back to Dashboard
        </Link>
        {isFullAdmin && (
          <Link to={`${basePath}/status`} className="text-sm text-blue-600 hover:text-blue-500">
            Change Status
          </Link>
        )}
        <Link to={`${basePath}/print`} className="text-sm text-blue-600 hover:text-blue-500" target="_blank">
          Print
        </Link>
        <Link to={`${basePath}/print-mayor`} className="text-sm text-blue-600 hover:text-blue-500" target="_blank">
          Mayor Print
        </Link>
        <Link to={`${basePath}/print-checklist`} className="text-sm text-blue-600 hover:text-blue-500" target="_blank">
          Checklist
        </Link>
      </div>

      <RequestSummary data={data} basePath={basePath} canEdit={isFullAdmin} />
    </div>
  );
}
