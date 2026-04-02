import { Outlet, useLoaderData } from "react-router";
import type { Route } from "./+types/euser";
import { requireEuser } from "~/lib/auth-middleware.server";
import { AppShell } from "~/components/layout/app-shell";
import { EuserNav } from "~/components/layout/euser-nav";

export async function loader({ request, context }: Route.LoaderArgs) {
  const session = await requireEuser(request, context);
  return {
    requestId: session.user_id,
    name: `${session.sessionData.fname || ""} ${session.sessionData.lname || ""}`.trim(),
  };
}

export default function EuserLayout() {
  const { requestId, name } = useLoaderData<typeof loader>();

  return (
    <AppShell nav={<EuserNav requestId={requestId} name={name} />}>
      <Outlet />
    </AppShell>
  );
}
