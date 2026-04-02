import { useLoaderData, useSearchParams, Link } from "react-router";
import type { Route } from "./+types/euser.request.$id._index";
import { getFullRequest } from "~/lib/db.server";
import { RequestSummary } from "~/components/tar/request-summary";
import { Alert } from "~/components/ui/alert";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const env = context.cloudflare.env;
  const data = await getFullRequest(env.TAR_DB, requestId);
  if (!data) {
    throw new Response("Request not found", { status: 404 });
  }
  return { data };
}

export default function EuserRequestView() {
  const { data } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const isNew = searchParams.get("new") === "1";
  const confirmationId = searchParams.get("confirmation");
  const basePath = `/euser/request/${data.request.id}`;
  const canEdit = data.request.status === "Draft";

  return (
    <div className="space-y-6">
      {isNew && confirmationId && (
        <Alert variant="success">
          Your Travel Approval Request has been created. Your Confirmation ID is:{" "}
          <strong className="font-mono">{confirmationId}</strong>. Please save this ID — you will
          need it to access your request later.
        </Alert>
      )}

      <RequestSummary data={data} basePath={basePath} canEdit={canEdit} />

      {canEdit && (
        <div className="flex justify-end gap-3">
          <Link
            to={`${basePath}/email`}
            className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Request Info
          </Link>
          <Link
            to={`${basePath}/submit`}
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
          >
            Submit Request
          </Link>
        </div>
      )}

      <div className="flex justify-end">
        <Link
          to={`${basePath}/print`}
          className="text-sm text-blue-600 hover:text-blue-500"
          target="_blank"
        >
          Print View
        </Link>
      </div>
    </div>
  );
}
