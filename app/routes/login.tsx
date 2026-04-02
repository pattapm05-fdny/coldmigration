import { Form, redirect, useActionData } from "react-router";
import type { Route } from "./+types/login";
import { getAdminByUsername } from "~/lib/db.server";
import { verifyPassword, createUserSession } from "~/lib/auth.server";
import { adminLoginSchema, parseFormData } from "~/lib/validators.server";
import { getOptionalSession } from "~/lib/auth-middleware.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const session = await getOptionalSession(request, context);
  if (session?.user_type === "admin") {
    throw redirect("/admin");
  }
  return null;
}

export async function action({ request, context }: Route.ActionArgs) {
  const formData = await request.formData();
  const parsed = parseFormData(adminLoginSchema, formData);

  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const env = context.cloudflare.env;
  const admin = await getAdminByUsername(env.TAR_DB, parsed.data.username);
  if (!admin) {
    return { errors: { username: "Invalid username or password" } };
  }

  const valid = await verifyPassword(parsed.data.password, admin.password_hash);
  if (!valid) {
    return { errors: { username: "Invalid username or password" } };
  }

  const cookie = await createUserSession(env.TAR_DB, env.SESSION_SECRET, "admin", admin.id, admin.role);

  return redirect("/admin", {
    headers: { "Set-Cookie": cookie },
  });
}

export default function AdminLoginPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Administrator Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Travel Approval Request System
          </p>
        </div>
        <Form method="post" className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          {actionData?.errors?.username && (
            <p className="text-sm text-red-600">{actionData.errors.username}</p>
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
