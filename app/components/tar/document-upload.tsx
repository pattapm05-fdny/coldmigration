import { Form } from "react-router";
import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarDocument } from "~/types/tar";

export function DocumentUpload({
  documents,
  errors,
  basePath,
}: {
  documents: TarDocument[];
  errors?: Record<string, string>;
  basePath: string;
}) {
  return (
    <div className="space-y-6">
      <FormSection title="Support Documents">
        {documents.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {documents.map((doc) => (
              <li key={doc.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-900">{doc.doc_name}</span>
                  {doc.doc_type && (
                    <span className="ml-2 text-xs text-gray-500">{doc.doc_type}</span>
                  )}
                </div>
                <Form method="post">
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="doc_id" value={doc.id} />
                  <button
                    type="submit"
                    className="text-sm text-red-600 hover:text-red-500"
                  >
                    Remove
                  </button>
                </Form>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic">No documents uploaded</p>
        )}
      </FormSection>

      <FormSection title="Add Document">
        <Form method="post" encType="multipart/form-data" className="space-y-4">
          <input type="hidden" name="intent" value="add" />
          <FormField
            label="Document Name"
            name="doc_name"
            required
            error={errors?.doc_name}
          />
          <FormField label="Document Type" name="doc_type" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">File</label>
            <input
              type="file"
              name="file"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <button
            type="submit"
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Upload Document
          </button>
        </Form>
      </FormSection>
    </div>
  );
}
