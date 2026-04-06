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
      <FormSection title="Primary Traveler's Information">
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
            required
            defaultValue={defaults?.traveler_title ?? ""}
          />
          <FormField
            label="Reference No."
            name="traveler_reference"
            defaultValue={defaults?.traveler_reference ?? ""}
          />
          <FormField
            label="Contact Phone"
            name="traveler_phone"
            type="tel"
            required
            defaultValue={defaults?.traveler_phone ?? ""}
          />
          <FormField
            label="Contact E-Mail"
            name="traveler_email"
            type="email"
            required
            defaultValue={defaults?.traveler_email}
            error={errors?.traveler_email}
          />
        </div>

        <div className="mt-4">
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Additional Travelers? <span className="text-red-500">*</span>
          </span>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="additional_travelers_yn"
                value="Y"
                defaultChecked={defaults?.additional_travelers_yn === "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="additional_travelers_yn"
                value="N"
                defaultChecked={defaults?.additional_travelers_yn !== "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              No
            </label>
          </div>
          {errors?.additional_travelers_yn && (
            <p className="text-sm text-red-600 mt-1">{errors.additional_travelers_yn}</p>
          )}
        </div>

        <div className="mt-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="first_time_traveler"
              value="on"
              defaultChecked={defaults?.first_time_traveler === "Y"}
              className="h-4 w-4 rounded text-blue-600 border-gray-300"
            />
            <span className="font-medium text-gray-700">First Time Traveler:</span>
            <span className="text-gray-500">Yes (if checked, complete W9 and submit with package)</span>
          </label>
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
              You agree to be bound by the terms and conditions set forth in the Travel Guidelines Memo
            </label>
          </div>
          {errors?.terms_accepted && (
            <p className="text-sm text-red-600 mt-1">{errors.terms_accepted}</p>
          )}
        </FormSection>
      )}

      <FormSection title="Preparer's Information">
        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-blue-600 cursor-pointer">
            <input
              type="checkbox"
              id="copy_preparer"
              className="h-4 w-4 rounded text-blue-600 border-gray-300"
              onChange={(e) => {
                const form = e.target.closest("form");
                if (!form) return;
                if (e.target.checked) {
                  (form.elements.namedItem("preparer_fname") as HTMLInputElement).value =
                    (form.elements.namedItem("traveler_fname") as HTMLInputElement).value;
                  (form.elements.namedItem("preparer_lname") as HTMLInputElement).value =
                    (form.elements.namedItem("traveler_lname") as HTMLInputElement).value;
                  (form.elements.namedItem("preparer_phone") as HTMLInputElement).value =
                    (form.elements.namedItem("traveler_phone") as HTMLInputElement).value;
                  (form.elements.namedItem("preparer_email") as HTMLInputElement).value =
                    (form.elements.namedItem("traveler_email") as HTMLInputElement).value;
                } else {
                  (form.elements.namedItem("preparer_fname") as HTMLInputElement).value = "";
                  (form.elements.namedItem("preparer_lname") as HTMLInputElement).value = "";
                  (form.elements.namedItem("preparer_phone") as HTMLInputElement).value = "";
                  (form.elements.namedItem("preparer_email") as HTMLInputElement).value = "";
                }
              }}
            />
            Check here if preparer's info is same as traveler's info above.
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="First Name"
            name="preparer_fname"
            required
            defaultValue={defaults?.preparer_fname ?? ""}
          />
          <FormField
            label="Last Name"
            name="preparer_lname"
            required
            defaultValue={defaults?.preparer_lname ?? ""}
          />
          <FormField
            label="Contact Phone"
            name="preparer_phone"
            type="tel"
            required
            defaultValue={defaults?.preparer_phone ?? ""}
          />
          <FormField
            label="Contact E-Mail"
            name="preparer_email"
            type="email"
            required
            defaultValue={defaults?.preparer_email ?? ""}
            error={errors?.preparer_email}
          />
        </div>
      </FormSection>
    </>
  );
}
