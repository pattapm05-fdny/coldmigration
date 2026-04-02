import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarTravelInfo, TarTravelMode } from "~/types/tar";

const TRAVEL_MODE_OPTIONS = [
  "Air",
  "Train",
  "Bus",
  "Personal Car",
  "Rental Car",
  "Taxi/Car Service",
  "Other",
];

export function TravelInfoForm({
  defaults,
  modes,
  errors,
}: {
  defaults?: Partial<TarTravelInfo> | null;
  modes?: TarTravelMode[];
  errors?: Record<string, string>;
}) {
  const selectedModes = new Set(modes?.map((m) => m.mode_type) || []);

  return (
    <FormSection title="Travel Information">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Departure Date"
            name="departure_date"
            type="date"
            required
            defaultValue={defaults?.departure_date ?? ""}
            error={errors?.departure_date}
          />
          <FormField
            label="Departure Time"
            name="departure_time"
            type="time"
            defaultValue={defaults?.departure_time ?? ""}
          />
          <FormField
            label="Return Date"
            name="return_date"
            type="date"
            required
            defaultValue={defaults?.return_date ?? ""}
            error={errors?.return_date}
          />
          <FormField
            label="Return Time"
            name="return_time"
            type="time"
            defaultValue={defaults?.return_time ?? ""}
          />
        </div>

        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">Daily Return?</span>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="daily_return"
                value="Y"
                defaultChecked={defaults?.daily_return === "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="daily_return"
                value="N"
                defaultChecked={defaults?.daily_return !== "Y"}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              No
            </label>
          </div>
        </div>

        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Mode of Travel <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {TRAVEL_MODE_OPTIONS.map((mode) => (
              <label key={mode} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="travel_modes"
                  value={mode}
                  defaultChecked={selectedModes.has(mode)}
                  className="h-4 w-4 rounded text-blue-600 border-gray-300"
                />
                {mode}
              </label>
            ))}
          </div>
          {errors?.travel_modes && (
            <p className="text-sm text-red-600 mt-1">{errors.travel_modes}</p>
          )}
        </div>
      </div>
    </FormSection>
  );
}
