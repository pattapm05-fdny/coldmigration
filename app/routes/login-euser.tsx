import { Form, redirect, useActionData } from "react-router";
import type { Route } from "./+types/login-euser";
import { getRequestByConfirmation } from "~/lib/db.server";
import { createUserSession } from "~/lib/auth.server";
import { euserLoginSchema, parseFormData } from "~/lib/validators.server";
import { getOptionalSession } from "~/lib/auth-middleware.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const session = await getOptionalSession(request, context);
  if (session?.user_type === "euser") {
    throw redirect(`/euser/request/${session.user_id}`);
  }
  return null;
}

export async function action({ request, context }: Route.ActionArgs) {
  const formData = await request.formData();
  const parsed = parseFormData(euserLoginSchema, formData);

  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const env = context.cloudflare.env;
  const tarRequest = await getRequestByConfirmation(
    env.TAR_DB,
    parsed.data.lname,
    parsed.data.confirmation_id
  );

  if (!tarRequest) {
    return { errors: { lname: "No matching request found. Please check your last name and confirmation ID." } };
  }

  const cookie = await createUserSession(
    env.TAR_DB,
    env.SESSION_SECRET,
    "euser",
    tarRequest.id,
    undefined,
    {
      fname: tarRequest.traveler_fname,
      lname: tarRequest.traveler_lname,
      status: tarRequest.status,
      tar_number: tarRequest.tar_number || undefined,
    }
  );

  return redirect(`/euser/request/${tarRequest.id}`, {
    headers: { "Set-Cookie": cookie },
  });
}

export default function EuserLoginPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="text-center text-2xl font-bold text-gray-900">
            User Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Access your Travel Approval Request
          </p>
        </div>
        <Form method="post" className="space-y-6">
          <div>
            <label htmlFor="lname" className="block text-sm font-medium text-gray-700">
              Last Name
            </label>
            <input
              id="lname"
              name="lname"
              type="text"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="confirmation_id" className="block text-sm font-medium text-gray-700">
              Confirmation ID
            </label>
            <input
              id="confirmation_id"
              name="confirmation_id"
              type="password"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          {actionData?.errors?.lname && (
            <p className="text-sm text-red-600">{actionData.errors.lname}</p>
          )}
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Sign In
          </button>
        </Form>
        <p className="text-center text-sm text-gray-500">
          <a href="/" className="text-blue-600 hover:text-blue-500">
            Back to Home
          </a>
        </p>
      </div>
    </div>
  );
}
