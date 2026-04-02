import { Form } from "react-router";
import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarAdditionalTraveler } from "~/types/tar";

export function AdditionalTravelerList({
  travelers,
  errors,
}: {
  travelers: TarAdditionalTraveler[];
  errors?: Record<string, string>;
}) {
  return (
    <div className="space-y-6">
      <FormSection title="Additional Travelers">
        {travelers.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {travelers.map((t) => (
              <li key={t.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-900">
                    {t.fname} {t.lname}
                  </span>
                  {t.title && <span className="ml-2 text-xs text-gray-500">{t.title}</span>}
                  {t.email && <span className="ml-2 text-xs text-gray-500">{t.email}</span>}
                </div>
                <Form method="post">
                  <input type="hidden" name="intent" value="remove" />
                  <input type="hidden" name="traveler_id" value={t.id} />
                  <button type="submit" className="text-sm text-red-600 hover:text-red-500">
                    Remove
                  </button>
                </Form>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic">No additional travelers</p>
        )}
      </FormSection>

      <FormSection title="Add Traveler">
        <Form method="post" className="space-y-4">
          <input type="hidden" name="intent" value="add" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="First Name"
              name="fname"
              required
              error={errors?.fname}
            />
            <FormField
              label="Last Name"
              name="lname"
              required
              error={errors?.lname}
            />
            <FormField label="Title" name="title" />
            <FormField label="Email" name="email" type="email" error={errors?.email} />
            <FormField label="Phone" name="phone" type="tel" />
          </div>
          <button
            type="submit"
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Add Traveler
          </button>
        </Form>
      </FormSection>
    </div>
  );
}
