import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarLodging } from "~/types/tar";

export function LodgingForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarLodging> | null;
  errors?: Record<string, string>;
}) {
  return (
    <FormSection title="Lodging Information">
      <div className="space-y-4">
        <FormField
          label="Hotel Name"
          name="hotel_name"
          defaultValue={defaults?.hotel_name ?? ""}
          error={errors?.hotel_name}
        />
        <FormField
          label="Address"
          name="hotel_address"
          defaultValue={defaults?.hotel_address ?? ""}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            label="City"
            name="hotel_city"
            defaultValue={defaults?.hotel_city ?? ""}
          />
          <FormField
            label="State"
            name="hotel_state"
            defaultValue={defaults?.hotel_state ?? ""}
          />
          <FormField
            label="Zip"
            name="hotel_zip"
            defaultValue={defaults?.hotel_zip ?? ""}
          />
        </div>
        <FormField
          label="Phone"
          name="hotel_phone"
          type="tel"
          defaultValue={defaults?.hotel_phone ?? ""}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Check-in Date"
            name="check_in_date"
            type="date"
            defaultValue={defaults?.check_in_date ?? ""}
          />
          <FormField
            label="Check-out Date"
            name="check_out_date"
            type="date"
            defaultValue={defaults?.check_out_date ?? ""}
          />
          <FormField
            label="Nightly Rate ($)"
            name="nightly_rate"
            type="number"
            defaultValue={defaults?.nightly_rate ?? ""}
          />
          <FormField
            label="Number of Nights"
            name="num_nights"
            type="number"
            defaultValue={defaults?.num_nights ?? ""}
          />
        </div>
      </div>
    </FormSection>
  );
}
