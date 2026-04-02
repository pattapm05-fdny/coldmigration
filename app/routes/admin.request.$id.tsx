import { Outlet } from "react-router";
import type { Route } from "./+types/admin.request.$id";

export async function loader({ params }: Route.LoaderArgs) {
  return { requestId: Number(params.id) };
}

export default function AdminRequestLayout() {
  return <Outlet />;
}
