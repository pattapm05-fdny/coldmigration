import { redirect } from "react-router";
import type { Route } from "./+types/euser.status";
import { requireEuser } from "~/lib/auth-middleware.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const session = await requireEuser(request, context);
  return redirect(`/euser/request/${session.user_id}`);
}
