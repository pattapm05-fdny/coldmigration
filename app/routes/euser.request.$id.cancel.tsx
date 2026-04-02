import { Form, redirect, useLoaderData, Link } from "react-router";
import type { Route } from "./+types/euser.request.$id.cancel";
import { getRequest, updateRequestStatus } from "~/lib/db.server";
import { Alert } from "~/components/ui/alert";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const request = await getRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!request) throw new Response("Not found", { status: 404 });
  return { requestId, tarNumber: request.tar_number, status: request.status };
}

export async function action({ context, params }: Route.ActionArgs) {
  const requestId = Number(params.id);
  await updateRequestStatus(context.cloudflare.env.TAR_DB, requestId, "Cancelled");
  return redirect(`/euser/request/${requestId}`);
}

export default function CancelPage() {
  const { requestId, tarNumber } = useLoaderData<typeof loader>();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Cancel Request</h2>
      <Alert variant="warning">
        Are you sure you want to cancel request <strong>{tarNumber}</strong>?
        This action cannot be undone.
      </Alert>
      <div className="flex gap-3">
        <Link
          to={`/euser/request/${requestId}`}
          className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Go Back
        </Link>
        <Form method="post">
          <button
            type="submit"
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
          >
            Cancel Request
          </button>
        </Form>
      </div>
    </div>
  );
}
