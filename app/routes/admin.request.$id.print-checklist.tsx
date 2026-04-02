import { useLoaderData } from "react-router";
import type { Route } from "./+types/admin.request.$id.print-checklist";
import { getFullRequest } from "~/lib/db.server";
import { requireAdmin } from "~/lib/auth-middleware.server";
import { PrintLayout } from "~/components/tar/print-layout";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdmin(request, context);
  const requestId = Number(params.id);
  const data = await getFullRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!data) throw new Response("Not found", { status: 404 });
  return { data };
}

export default function ChecklistPrintView() {
  const { data } = useLoaderData<typeof loader>();
  return <PrintLayout data={data} variant="checklist" />;
}
