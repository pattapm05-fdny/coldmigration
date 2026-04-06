import { useState } from "react";
import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarFiscalImpact } from "~/types/tar";

export function FiscalImpactForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarFiscalImpact> | null;
  errors?: Record<string, string>;
}) {
  const [enterprise, setEnterprise] = useState(defaults?.enterprise_account || "Y");
  const [paymentMethod, setPaymentMethod] = useState(defaults?.payment_method || "");
  const [fundingSource, setFundingSource] = useState(defaults?.funding_source || "");

  const showRentalCompany = enterprise === "N";
  const showCardholderFields = paymentMethod === "TC";
  const showNonFdnyFields = fundingSource === "GT" || fundingSource === "OG" || fundingSource === "PF";

  return (
    <>
      <FormSection title="FDNY Accounts">
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">
              Enterprise Account: <span className="text-red-500">*</span>
            </span>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="enterprise_account"
                  value="Y"
                  checked={enterprise === "Y"}
                  onChange={(e) => setEnterprise(e.target.value)}
                  className="h-4 w-4 text-blue-600 border-gray-300"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="enterprise_account"
                  value="N"
                  checked={enterprise === "N"}
                  onChange={(e) => setEnterprise(e.target.value)}
                  className="h-4 w-4 text-blue-600 border-gray-300"
                />
                No
              </label>
            </div>
            {errors?.enterprise_account && (
              <p className="text-sm text-red-600 mt-1">{errors.enterprise_account}</p>
            )}
          </div>

          {showRentalCompany && (
            <FormField
              label="Name of Car Rental Company"
              name="rental_company_name"
              required
              defaultValue={defaults?.rental_company_name ?? ""}
              error={errors?.rental_company_name}
            />
          )}
        </div>
      </FormSection>

      <FormSection title="Payment Method">
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method: <span className="text-red-500">*</span>
            </span>
            <div className="space-y-2">
              {[
                { value: "TC", label: "FDNY Issued Personal Travel Card" },
                { value: "EL", label: "Via EuroLloyd/FDNY Central Account" },
                { value: "RE", label: "To Be Reimbursed After Trip" },
                { value: "PO", label: "Purchase Order Via Fiscal Services" },
                { value: "EP", label: "Enterprise Car Rental Account" },
                { value: "NA", label: "Not Applicable" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="payment_method"
                    value={opt.value}
                    checked={paymentMethod === opt.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 text-blue-600 border-gray-300"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            {errors?.payment_method && (
              <p className="text-sm text-red-600 mt-1">{errors.payment_method}</p>
            )}
          </div>

          {showCardholderFields && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Name of Cardholder"
                name="cardholder_name"
                required
                defaultValue={defaults?.cardholder_name ?? ""}
                error={errors?.cardholder_name}
              />
              <FormField
                label="Last 4 Digits of Card"
                name="card_last_four"
                maxLength={4}
                required
                defaultValue={defaults?.card_last_four ?? ""}
                error={errors?.card_last_four}
              />
            </div>
          )}
        </div>
      </FormSection>

      <FormSection title="Cost Born by Department">
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">
              Funding Source: <span className="text-red-500">*</span>
            </span>
            <div className="space-y-2">
              {[
                { value: "FD", label: "FDNY" },
                { value: "GT", label: "Grants (Includes UASI, SHSG and Port Grants)" },
                { value: "OG", label: "Other Government Entity/Grants" },
                { value: "PF", label: "Private Funds" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="funding_source"
                    value={opt.value}
                    checked={fundingSource === opt.value}
                    onChange={(e) => setFundingSource(e.target.value)}
                    className="h-4 w-4 text-blue-600 border-gray-300"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            {errors?.funding_source && (
              <p className="text-sm text-red-600 mt-1">{errors.funding_source}</p>
            )}
          </div>

          {showNonFdnyFields && (
            <>
              <FormField
                label="Name of Grant"
                name="grant_name"
                required
                defaultValue={defaults?.grant_name ?? ""}
                error={errors?.grant_name}
              />
              <FormField
                label="Budget Line - Travel Costs"
                name="budget_line_travel"
                required
                defaultValue={defaults?.budget_line_travel ?? ""}
                error={errors?.budget_line_travel}
              />
              <FormField
                label="Budget Line - Backfill / Overtime Costs"
                name="budget_line_backfill"
                required
                defaultValue={defaults?.budget_line_backfill ?? ""}
                error={errors?.budget_line_backfill}
              />
              <p className="text-xs text-gray-500">*Indicate NONE if applicable.</p>

              <div>
                <span className="block text-sm font-medium text-gray-700 mb-2">
                  Initial Cost of Travel Born by Department: <span className="text-red-500">*</span>
                </span>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="initial_cost_born_by_dept"
                      value="Y"
                      defaultChecked={defaults?.initial_cost_born_by_dept === "Y"}
                      className="h-4 w-4 text-blue-600 border-gray-300"
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="initial_cost_born_by_dept"
                      value="N"
                      defaultChecked={defaults?.initial_cost_born_by_dept === "N"}
                      className="h-4 w-4 text-blue-600 border-gray-300"
                    />
                    No - all costs are covered upfront by the sponsoring entity.
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="initial_cost_born_by_dept"
                      value="Z"
                      defaultChecked={defaults?.initial_cost_born_by_dept === "Z"}
                      className="h-4 w-4 text-blue-600 border-gray-300"
                    />
                    No - requires initial outlay by Dept./employee which is fully reimbursable.
                  </label>
                </div>
              </div>
            </>
          )}
        </div>
      </FormSection>

      <FormSection title="Attendance on Department Time">
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="dept_time"
              value="Y"
              defaultChecked={defaults?.dept_time !== "N"}
              className="h-4 w-4 text-blue-600 border-gray-300"
            />
            Yes
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="dept_time"
              value="N"
              defaultChecked={defaults?.dept_time === "N"}
              className="h-4 w-4 text-blue-600 border-gray-300"
            />
            No
          </label>
        </div>
        {errors?.dept_time && (
          <p className="text-sm text-red-600 mt-1">{errors.dept_time}</p>
        )}
      </FormSection>

      <FormSection title="Guest Speaker">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Are you a guest speaker or panelist? <span className="text-red-500">*</span>
          </span>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="guest_speaker"
                value="Y"
                defaultChecked={defaults?.guest_speaker === "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="guest_speaker"
                value="N"
                defaultChecked={defaults?.guest_speaker !== "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              No
            </label>
          </div>
          {errors?.guest_speaker && (
            <p className="text-sm text-red-600 mt-1">{errors.guest_speaker}</p>
          )}
        </div>
      </FormSection>
    </>
  );
}
