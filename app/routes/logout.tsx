import { redirect } from "react-router";
import type { Route } from "./+types/logout";
import { destroySession } from "~/lib/auth.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const env = context.cloudflare.env;
  const cookie = await destroySession(env.TAR_DB, env.SESSION_SECRET, request);
  return redirect("/", {
    headers: { "Set-Cookie": cookie },
  });
}
