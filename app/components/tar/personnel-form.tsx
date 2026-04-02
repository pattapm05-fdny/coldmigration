import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarRequest } from "~/types/tar";

export function PersonnelForm({
  defaults,
  errors,
  showTerms,
}: {
  defaults?: Partial<TarRequest>;
  errors?: Record<string, string>;
  showTerms?: boolean;
}) {
  return (
    <>
      <FormSection title="Traveler Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="First Name"
            name="traveler_fname"
            required
            defaultValue={defaults?.traveler_fname}
            error={errors?.traveler_fname}
          />
          <FormField
            label="Last Name"
            name="traveler_lname"
            required
            defaultValue={defaults?.traveler_lname}
            error={errors?.traveler_lname}
          />
          <FormField
            label="Title"
            name="traveler_title"
            defaultValue={defaults?.traveler_title ?? ""}
          />
          <FormField
            label="Email"
            name="traveler_email"
            type="email"
            required
            defaultValue={defaults?.traveler_email}
            error={errors?.traveler_email}
          />
          <FormField
            label="Phone"
            name="traveler_phone"
            type="tel"
            defaultValue={defaults?.traveler_phone ?? ""}
          />
          <FormField
            label="Reference #"
            name="traveler_reference"
            defaultValue={defaults?.traveler_reference ?? ""}
          />
        </div>
      </FormSection>

      <FormSection title="Preparer Information" description="If different from traveler">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="First Name"
            name="preparer_fname"
            defaultValue={defaults?.preparer_fname ?? ""}
          />
          <FormField
            label="Last Name"
            name="preparer_lname"
            defaultValue={defaults?.preparer_lname ?? ""}
          />
          <FormField
            label="Email"
            name="preparer_email"
            type="email"
            defaultValue={defaults?.preparer_email ?? ""}
            error={errors?.preparer_email}
          />
          <FormField
            label="Phone"
            name="preparer_phone"
            type="tel"
            defaultValue={defaults?.preparer_phone ?? ""}
          />
        </div>
      </FormSection>

      {showTerms && (
        <FormSection title="Terms & Conditions">
          <div className="flex items-start gap-3">
            <input
              id="terms_accepted"
              name="terms_accepted"
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="terms_accepted" className="text-sm text-gray-700">
              I certify that the information provided is accurate and that this travel is necessary
              for official business. I understand that approval is required before making any travel
              arrangements and that all expenses must comply with applicable policies.
            </label>
          </div>
          {errors?.terms_accepted && (
            <p className="text-sm text-red-600 mt-1">{errors.terms_accepted}</p>
          )}
        </FormSection>
      )}
    </>
  );
}
