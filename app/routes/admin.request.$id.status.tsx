import { Form, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/admin.request.$id.status";
import { getRequest, updateRequestStatus } from "~/lib/db.server";

import { requireAdminFull } from "~/lib/auth-middleware.server";
import { statusSchema, parseFormData } from "~/lib/validators.server";
import { FormSection } from "~/components/ui/form-section";
import { StatusBadge } from "~/components/ui/status-badge";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const tarRequest = await getRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!tarRequest) throw new Response("Not found", { status: 404 });
  return { tarRequest };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const formData = await request.formData();
  const parsed = parseFormData(statusSchema, formData);
  if (!parsed.success) return { errors: parsed.errors };

  const tarRequest = await getRequest(context.cloudflare.env.TAR_DB, requestId);
  await updateRequestStatus(context.cloudflare.env.TAR_DB, requestId, parsed.data.status, parsed.data.status_description);
  console.log(JSON.stringify({
    event: "status_changed",
    requestId,
    tarNumber: tarRequest?.tar_number,
    traveler: tarRequest ? `${tarRequest.traveler_fname} ${tarRequest.traveler_lname}` : null,
    oldStatus: tarRequest?.status,
    newStatus: parsed.data.status,
  }));
  return redirect(`/admin/request/${requestId}`);
}

const statuses = [
  { value: "Draft", label: "Draft", desc: "User has not fully completed the approval request." },
  { value: "Submitted", label: "Submitted", desc: "User has completed and submitted the request; no more changes can be made." },
  { value: "Under Review", label: "Under Review", desc: "Request is being reviewed by administrators." },
  { value: "Approved", label: "Approved", desc: "Travel request has been approved." },
  { value: "Denied", label: "Denied", desc: "Travel request has been denied." },
  { value: "Returned", label: "Returned from Trip", desc: "Traveler has returned; preparer should submit receipts." },
  { value: "Receipts Received", label: "Receipts Received", desc: "Receipts have been received for processing." },
  { value: "Vouchers Submitted", label: "Vouchers Submitted", desc: "Vouchers have been submitted for reimbursement." },
  { value: "Reimbursement", label: "Reimbursement", desc: "Reimbursement has been processed." },
  { value: "Closed", label: "Closed", desc: "Request is closed." },
  { value: "Cancelled", label: "Cancelled", desc: "Request has been cancelled." },
];

export default function StatusEditPage() {
  const { tarRequest } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Update Status — {tarRequest.tar_number}
      </h2>
      <p className="mb-4 text-sm text-gray-600">
        Current status: <StatusBadge status={tarRequest.status} />
      </p>
      <Form method="post" className="space-y-6">
        <FormSection title="New Status">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                name="status"
                defaultValue={tarRequest.status}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
              >
                {statuses.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              {actionData?.errors?.status && (
                <p className="text-sm text-red-600 mt-1">{actionData.errors.status}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
              <textarea
                name="status_description"
                defaultValue={tarRequest.status_description || ""}
                rows={3}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Status Descriptions">
          <dl className="space-y-2 text-sm">
            {statuses.map((s) => (
              <div key={s.value} className="flex gap-2">
                <dt className="font-semibold text-gray-700 min-w-[160px]">{s.label}:</dt>
                <dd className="text-gray-600">{s.desc}</dd>
              </div>
            ))}
          </dl>
        </FormSection>

        <div className="flex justify-end gap-3">
          <a href={`/admin/request/${tarRequest.id}`} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Cancel</a>
          <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">Update Status</button>
        </div>
      </Form>
    </div>
  );
}
