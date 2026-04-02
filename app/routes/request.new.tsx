import { Form, redirect, useActionData } from "react-router";
import type { Route } from "./+types/request.new";
import { createRequest } from "~/lib/db.server";
import { createUserSession } from "~/lib/auth.server";
import { requestSchema, parseFormData } from "~/lib/validators.server";
import { generateTarNumber, generateConfirmationId } from "~/lib/reference.server";
import { AppShell } from "~/components/layout/app-shell";
import { PersonnelForm } from "~/components/tar/personnel-form";
import { Alert } from "~/components/ui/alert";

export async function action({ request, context }: Route.ActionArgs) {
  const formData = await request.formData();
  const parsed = parseFormData(requestSchema, formData);

  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const env = context.cloudflare.env;
  const tarNumber = await generateTarNumber(env.TAR_DB);
  const confirmationId = generateConfirmationId();

  const requestId = await createRequest(env.TAR_DB, {
    tar_number: tarNumber,
    confirmation_id: confirmationId,
    ...parsed.data,
  });

  const cookie = await createUserSession(
    env.TAR_DB,
    env.SESSION_SECRET,
    "euser",
    requestId,
    undefined,
    {
      fname: parsed.data.traveler_fname,
      lname: parsed.data.traveler_lname,
      tar_number: tarNumber,
    }
  );

  return redirect(`/euser/request/${requestId}?new=1&confirmation=${confirmationId}`, {
    headers: { "Set-Cookie": cookie },
  });
}

export default function NewRequestPage() {
  const actionData = useActionData<typeof action>();

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          New Travel Approval Request
        </h1>
        <Alert variant="info">
          Complete the traveler and preparer information below to create your request.
          After submission, you will receive a Confirmation ID to access your request later.
        </Alert>
        <Form method="post" className="mt-6 space-y-6">
          <PersonnelForm errors={actionData?.errors} showTerms />
          <div className="flex justify-end gap-3">
            <a
              href="/"
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </a>
            <button
              type="submit"
              className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create Request
            </button>
          </div>
        </Form>
      </div>
    </AppShell>
  );
}
