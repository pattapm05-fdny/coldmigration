import { Form, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/admin.request.$id.lodging";
import { requireAdminFull } from "~/lib/auth-middleware.server";
import { getLodging, upsertLodging } from "~/lib/db.server";
import { lodgingSchema, parseFormData } from "~/lib/validators.server";
import { LodgingForm } from "~/components/tar/lodging-form";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const lodging = await getLodging(context.cloudflare.env.TAR_DB, requestId);
  return { lodging, requestId };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const formData = await request.formData();
  const parsed = parseFormData(lodgingSchema, formData);
  if (!parsed.success) return { errors: parsed.errors };

  await upsertLodging(context.cloudflare.env.TAR_DB, requestId, parsed.data);
  return redirect(`/admin/request/${requestId}`);
}

export default function LodgingEditPage() {
  const { lodging, requestId } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Lodging Information</h2>
      <Form method="post" className="space-y-6">
        <LodgingForm defaults={lodging} errors={actionData?.errors} />
        <div className="flex justify-end gap-3">
          <a href={`/admin/request/${requestId}`} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Cancel</a>
          <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">Save</button>
        </div>
      </Form>
    </div>
  );
}
