import { Outlet, useLoaderData } from "react-router";
import type { Route } from "./+types/euser.request.$id";
import { requireRequestOwner } from "~/lib/auth-middleware.server";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  await requireRequestOwner(request, context, requestId);
  return { requestId };
}

export default function EuserRequestLayout() {
  return <Outlet />;
}
