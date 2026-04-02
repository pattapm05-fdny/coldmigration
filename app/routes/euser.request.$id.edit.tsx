import { Form, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/euser.request.$id.edit";
import { getRequest, updatePersonnelInfo } from "~/lib/db.server";
import { requestSchema, parseFormData } from "~/lib/validators.server";
import { PersonnelForm } from "~/components/tar/personnel-form";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const env = context.cloudflare.env;
  const request = await getRequest(env.TAR_DB, requestId);
  if (!request) {
    throw new Response("Request not found", { status: 404 });
  }
  return { request };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  const requestId = Number(params.id);
  const formData = await request.formData();

  // Don't require terms for edit
  const schema = requestSchema.omit({ terms_accepted: true });
  const parsed = parseFormData(schema, formData);

  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const env = context.cloudflare.env;
  await updatePersonnelInfo(env.TAR_DB, requestId, parsed.data);

  return redirect(`/euser/request/${requestId}`);
}

export default function EditPersonnelPage() {
  const { request: req } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Edit Traveler / Preparer Information
      </h2>
      <Form method="post" className="space-y-6">
        <PersonnelForm defaults={req} errors={actionData?.errors} />
        <div className="flex justify-end gap-3">
          <a
            href={`/euser/request/${req.id}`}
            className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Cancel
          </a>
          <button
            type="submit"
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </Form>
    </div>
  );
}
