import { redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/admin.request.$id.documents";
import { requireAdminFull } from "~/lib/auth-middleware.server";
import { getDocuments, addDocument, deleteDocument, getDocument } from "~/lib/db.server";
import { documentSchema, parseFormData } from "~/lib/validators.server";
import { DocumentUpload } from "~/components/tar/document-upload";
import { Link } from "react-router";

export async function loader({ request, context, params }: Route.LoaderArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const documents = await getDocuments(context.cloudflare.env.TAR_DB, requestId);
  return { documents, requestId };
}

export async function action({ request, context, params }: Route.ActionArgs) {
  await requireAdminFull(request, context);
  const requestId = Number(params.id);
  const formData = await request.formData();
  const intent = formData.get("intent");
  const env = context.cloudflare.env;

  if (intent === "delete") {
    const docId = Number(formData.get("doc_id"));
    const doc = await getDocument(env.TAR_DB, docId);
    if (doc?.r2_key) {
      await env.TAR_DOCS.delete(doc.r2_key);
    }
    await deleteDocument(env.TAR_DB, docId);
    return redirect(`/admin/request/${requestId}/documents`);
  }

  // intent === "add"
  const parsed = parseFormData(documentSchema, formData);
  if (!parsed.success) return { errors: parsed.errors };

  let r2Key: string | undefined;
  const file = formData.get("file") as File | null;
  if (file && file.size > 0) {
    r2Key = `${requestId}/${Date.now()}-${file.name}`;
    await env.TAR_DOCS.put(r2Key, file.stream(), {
      httpMetadata: { contentType: file.type },
    });
  }

  await addDocument(env.TAR_DB, requestId, {
    ...parsed.data,
    r2_key: r2Key,
  });

  return redirect(`/admin/request/${requestId}/documents`);
}

export default function DocumentsPage() {
  const { documents, requestId } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Support Documents</h2>
      <DocumentUpload
        documents={documents}
        errors={actionData?.errors}
        basePath={`/admin/request/${requestId}`}
      />
      <div className="mt-6 flex justify-end">
        <Link
          to={`/admin/request/${requestId}`}
          className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Back to Request
        </Link>
      </div>
    </div>
  );
}
