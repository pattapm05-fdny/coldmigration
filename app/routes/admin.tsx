import { Outlet, useLoaderData } from "react-router";
import type { Route } from "./+types/admin";
import { requireAdmin } from "~/lib/auth-middleware.server";
import { AppShell } from "~/components/layout/app-shell";
import { AdminNav } from "~/components/layout/admin-nav";

export async function loader({ request, context }: Route.LoaderArgs) {
  const session = await requireAdmin(request, context);
  return { role: session.role || "admin" };
}

export default function AdminLayout() {
  const { role } = useLoaderData<typeof loader>();

  return (
    <AppShell nav={<AdminNav role={role} />}>
      <Outlet />
    </AppShell>
  );
}
