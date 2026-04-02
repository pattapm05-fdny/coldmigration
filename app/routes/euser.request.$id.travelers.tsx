import { redirect, useActionData, useLoaderData, Link } from "react-router";
import type { Route } from "./+types/euser.request.$id.travelers";
import { getAdditionalTravelers, addAdditionalTraveler, deleteAdditionalTraveler } from "~/lib/db.server";
import { travelerSchema, parseFormData } from "~/lib/validators.server";
import { AdditionalTravelerList } from "~/components/tar/additional-traveler-form";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const travelers = await getAdditionalTravelers(context.cloudflare.env.TAR_DB, requestId);
  return { travelers, requestId };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  const requestId = Number(params.id);
  const formData = await request.formData();
  const intent = formData.get("intent");
  const db = context.cloudflare.env.TAR_DB;

  if (intent === "remove") {
    const travelerId = Number(formData.get("traveler_id"));
    await deleteAdditionalTraveler(db, travelerId);
    return redirect(`/euser/request/${requestId}/travelers`);
  }

  // intent === "add"
  const parsed = parseFormData(travelerSchema, formData);
  if (!parsed.success) return { errors: parsed.errors };

  await addAdditionalTraveler(db, requestId, parsed.data);
  return redirect(`/euser/request/${requestId}/travelers`);
}

export default function TravelersPage() {
  const { travelers, requestId } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Additional Travelers</h2>
      <AdditionalTravelerList travelers={travelers} errors={actionData?.errors} />
      <div className="mt-6 flex justify-end">
        <Link
          to={`/euser/request/${requestId}`}
          className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Back to Request
        </Link>
      </div>
    </div>
  );
}
