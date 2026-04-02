import type { Route } from "./+types/admin.reports.$report.pdf";
import { requireAdmin } from "~/lib/auth-middleware.server";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdmin(request, context);

  const report = params.report;

  return new Response(
    `PDF generation will be implemented with @react-pdf/renderer\n\nRequested report: ${report}`,
    {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
      },
    }
  );
}
