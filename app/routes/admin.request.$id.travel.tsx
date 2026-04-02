import { Form, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/admin.request.$id.travel";
import { requireAdminFull } from "~/lib/auth-middleware.server";
import { getTravelInfo, getTravelModes, upsertTravelInfo, replaceTravelModes } from "~/lib/db.server";
import { travelInfoSchema, parseFormData } from "~/lib/validators.server";
import { TravelInfoForm } from "~/components/tar/travel-info-form";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const db = context.cloudflare.env.TAR_DB;
  const [travelInfo, modes] = await Promise.all([
    getTravelInfo(db, requestId),
    getTravelModes(db, requestId),
  ]);
  return { travelInfo, modes, requestId };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const formData = await request.formData();
  const parsed = parseFormData(travelInfoSchema, formData);

  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const db = context.cloudflare.env.TAR_DB;
  const { travel_modes, ...travelData } = parsed.data;

  await upsertTravelInfo(db, requestId, travelData);
  await replaceTravelModes(db, requestId, travel_modes.map((m: string) => ({ mode_type: m })));

  return redirect(`/admin/request/${requestId}`);
}

export default function TravelEditPage() {
  const { travelInfo, modes, requestId } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Travel Information</h2>
      <Form method="post" className="space-y-6">
        <TravelInfoForm defaults={travelInfo} modes={modes} errors={actionData?.errors} />
        <div className="flex justify-end gap-3">
          <a href={`/admin/request/${requestId}`} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Cancel</a>
          <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">Save</button>
        </div>
      </Form>
    </div>
  );
}
