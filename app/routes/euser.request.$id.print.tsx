import { useLoaderData } from "react-router";
import type { Route } from "./+types/euser.request.$id.print";
import { getFullRequest } from "~/lib/db.server";
import { PrintLayout } from "~/components/tar/print-layout";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const data = await getFullRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!data) throw new Response("Not found", { status: 404 });
  return { data };
}

export default function EuserPrintView() {
  const { data } = useLoaderData<typeof loader>();
  return <PrintLayout data={data} />;
}
