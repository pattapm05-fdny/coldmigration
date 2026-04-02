import { FormField, TextAreaField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarOtherCosts } from "~/types/tar";

export function OtherCostsForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarOtherCosts> | null;
  errors?: Record<string, string>;
}) {
  return (
    <FormSection title="Other Costs">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <FormField label="Airfare ($)" name="airfare" type="number" defaultValue={defaults?.airfare ?? 0} />
        <FormField label="Train ($)" name="train" type="number" defaultValue={defaults?.train ?? 0} />
        <FormField label="Bus ($)" name="bus" type="number" defaultValue={defaults?.bus ?? 0} />
        <FormField label="Taxi ($)" name="taxi" type="number" defaultValue={defaults?.taxi ?? 0} />
        <FormField label="Car Rental ($)" name="car_rental" type="number" defaultValue={defaults?.car_rental ?? 0} />
        <FormField label="Fuel ($)" name="fuel" type="number" defaultValue={defaults?.fuel ?? 0} />
        <FormField label="Tolls ($)" name="tolls" type="number" defaultValue={defaults?.tolls ?? 0} />
        <FormField label="Parking ($)" name="parking" type="number" defaultValue={defaults?.parking ?? 0} />
        <FormField label="Lodging ($)" name="lodging_cost" type="number" defaultValue={defaults?.lodging_cost ?? 0} />
        <FormField label="Meals ($)" name="meals" type="number" defaultValue={defaults?.meals ?? 0} />
        <FormField label="Registration ($)" name="registration" type="number" defaultValue={defaults?.registration ?? 0} />
        <FormField label="Misc ($)" name="misc" type="number" defaultValue={defaults?.misc ?? 0} />
      </div>
      <TextAreaField
        label="Misc Description"
        name="misc_description"
        defaultValue={defaults?.misc_description ?? ""}
        rows={2}
      />
    </FormSection>
  );
}
