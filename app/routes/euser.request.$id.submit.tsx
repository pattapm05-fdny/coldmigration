import { Form, redirect, useLoaderData, Link } from "react-router";
import type { Route } from "./+types/euser.request.$id.submit";
import { getRequest, updateRequestStatus } from "~/lib/db.server";
import { checkIncomplete } from "~/lib/incomplete-check.server";
import { Alert } from "~/components/ui/alert";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const db = context.cloudflare.env.TAR_DB;
  const request = await getRequest(db, requestId);
  if (!request) throw new Response("Not found", { status: 404 });
  if (request.status !== "Draft") {
    return redirect(`/euser/request/${requestId}`);
  }

  const missing = await checkIncomplete(db, requestId);
  return { requestId, missing, tarNumber: request.tar_number };
}

export async function action({ context, params }: Route.ActionArgs) {
  const requestId = Number(params.id);
  const db = context.cloudflare.env.TAR_DB;

  const missing = await checkIncomplete(db, requestId);
  if (missing.length > 0) {
    return redirect(`/euser/request/${requestId}/submit`);
  }

  const request = await getRequest(db, requestId);
  await updateRequestStatus(db, requestId, "Submitted");
  console.log(JSON.stringify({
    event: "expense_submitted",
    requestId,
    tarNumber: request?.tar_number,
    traveler: request ? `${request.traveler_fname} ${request.traveler_lname}` : null,
    email: request?.traveler_email,
  }));
  return redirect(`/euser/request/${requestId}`);
}

export default function SubmitPage() {
  const { requestId, missing, tarNumber } = useLoaderData<typeof loader>();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Submit Request</h2>

      {missing.length > 0 ? (
        <>
          <Alert variant="warning">
            The following sections must be completed before submitting:
          </Alert>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            {missing.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ul>
          <Link
            to={`/euser/request/${requestId}`}
            className="inline-block py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Back to Request
          </Link>
        </>
      ) : (
        <>
          <Alert variant="info">
            You are about to submit request <strong>{tarNumber}</strong> for review.
            Once submitted, you will not be able to make further changes.
          </Alert>
          <div className="flex gap-3">
            <Link
              to={`/euser/request/${requestId}`}
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </Link>
            <Form method="post">
              <button
                type="submit"
                className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
              >
                Confirm Submission
              </button>
            </Form>
          </div>
        </>
      )}
    </div>
  );
}
