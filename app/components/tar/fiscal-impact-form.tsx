import { FormField, TextAreaField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarFiscalImpact } from "~/types/tar";

export function FiscalImpactForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarFiscalImpact> | null;
  errors?: Record<string, string>;
}) {
  return (
    <FormSection title="Fiscal Impact">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Funding Source"
          name="funding_source"
          defaultValue={defaults?.funding_source ?? ""}
          error={errors?.funding_source}
        />
        <FormField
          label="Budget Code"
          name="budget_code"
          defaultValue={defaults?.budget_code ?? ""}
          error={errors?.budget_code}
        />
        <FormField
          label="COIB Code"
          name="coib_code"
          defaultValue={defaults?.coib_code ?? ""}
          error={errors?.coib_code}
        />
        <FormField
          label="Fiscal Year"
          name="fiscal_year"
          defaultValue={defaults?.fiscal_year ?? ""}
          error={errors?.fiscal_year}
        />
        <FormField
          label="Amount ($)"
          name="amount"
          type="number"
          defaultValue={defaults?.amount ?? ""}
          error={errors?.amount}
        />
      </div>
      <TextAreaField
        label="Notes"
        name="notes"
        defaultValue={defaults?.notes ?? ""}
        rows={3}
      />
    </FormSection>
  );
}
