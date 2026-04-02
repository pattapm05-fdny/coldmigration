import { Form, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/euser.request.$id.email";
import { getRequest } from "~/lib/db.server";
import { emailInfoSchema, parseFormData } from "~/lib/validators.server";
import { sendEmail } from "~/lib/email.server";
import { FormField, TextAreaField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import { Alert } from "~/components/ui/alert";

export async function loader({ context, params }: Route.LoaderArgs) {
  const requestId = Number(params.id);
  const request = await getRequest(context.cloudflare.env.TAR_DB, requestId);
  if (!request) throw new Response("Not found", { status: 404 });
  return {
    requestId,
    tarNumber: request.tar_number,
    fname: request.traveler_fname,
    lname: request.traveler_lname,
    email: request.traveler_email,
  };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  const requestId = Number(params.id);
  const formData = await request.formData();
  const parsed = parseFormData(emailInfoSchema, formData);
  if (!parsed.success) return { errors: parsed.errors, sent: false };

  const tarNumber = formData.get("tar_number") as string;
  const env = context.cloudflare.env;

  await sendEmail((env as Record<string, string>).RESEND_API_KEY || "", {
    to: "travel-office@example.com",
    from: parsed.data.email,
    subject: `Request For More Information - TAR #${tarNumber}`,
    text: `TAR #: ${tarNumber}\nFirst Name: ${parsed.data.fname}\nLast Name: ${parsed.data.lname}\n\nMessage: ${parsed.data.message}`,
  });

  return { errors: undefined, sent: true };
}

export default function EmailPage() {
  const { requestId, tarNumber, fname, lname, email } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  if (actionData?.sent) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Alert variant="success">
          Your request for more information has been sent. A reply will be sent to you within 24-48 hours.
        </Alert>
        <a
          href={`/euser/request/${requestId}`}
          className="inline-block py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Back to Request
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Request Information</h2>
      <Form method="post" className="space-y-6">
        <input type="hidden" name="tar_number" value={tarNumber || ""} />
        <FormSection title="Contact Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="First Name" name="fname" required defaultValue={fname} error={actionData?.errors?.fname} />
            <FormField label="Last Name" name="lname" required defaultValue={lname} error={actionData?.errors?.lname} />
            <FormField label="Email" name="email" type="email" required defaultValue={email} error={actionData?.errors?.email} />
          </div>
          <TextAreaField
            label="Message"
            name="message"
            required
            maxLength={1000}
            error={actionData?.errors?.message}
          />
        </FormSection>
        <div className="flex justify-end gap-3">
          <a href={`/euser/request/${requestId}`} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Cancel</a>
          <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">Send</button>
        </div>
      </Form>
    </div>
  );
}
