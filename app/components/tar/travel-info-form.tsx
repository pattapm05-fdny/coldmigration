import { useState } from "react";
import { FormField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarTravelInfo } from "~/types/tar";

const TRAVEL_MODES = [
  { value: "AI", label: "Airline" },
  { value: "TR", label: "Train" },
  { value: "CV", label: "City Vehicle" },
  { value: "PC", label: "Personal Car" },
  { value: "RC", label: "Rental Car" },
];

export function TravelInfoForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarTravelInfo> | null;
  errors?: Record<string, string>;
}) {
  const [mode, setMode] = useState(defaults?.travel_mode || "");

  const showTravelCost = mode === "AI" || mode === "TR" || mode === "RC";
  const showTollsAndGas = mode === "CV";
  const showTollsAndMileage = mode === "PC";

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
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Primary Travel Mode: <span className="text-red-500">*</span>
          </span>
          <div className="flex flex-wrap gap-4">
            {TRAVEL_MODES.map((m) => (
              <label key={m.value} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="travel_mode"
                  value={m.value}
                  checked={mode === m.value}
                  onChange={(e) => setMode(e.target.value)}
                  className="h-4 w-4 text-blue-600 border-gray-300"
                />
                {m.label}
              </label>
            ))}
          </div>
          {errors?.travel_mode && (
            <p className="text-sm text-red-600 mt-1">{errors.travel_mode}</p>
          )}
        </div>

        {showTravelCost && (
          <div className="mt-2">
            <FormField
              label="Travel Cost ($)"
              name="travel_cost"
              type="number"
              required
              defaultValue={defaults?.travel_cost ?? 0}
              error={errors?.travel_cost}
            />
            <p className="text-sm text-red-500 mt-1">This is the total cost for all travelers involved</p>
          </div>
        )}

        {showTollsAndGas && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <FormField
              label="Est. Tolls ($)"
              name="est_tolls"
              type="number"
              required
              defaultValue={defaults?.est_tolls ?? 0}
              error={errors?.est_tolls}
            />
            <FormField
              label="Est. Gas Cost ($)"
              name="est_gas_cost"
              type="number"
              required
              defaultValue={defaults?.est_gas_cost ?? 0}
              error={errors?.est_gas_cost}
            />
          </div>
        )}

        {showTollsAndMileage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <FormField
              label="Est. Tolls ($)"
              name="est_tolls"
              type="number"
              required
              defaultValue={defaults?.est_tolls ?? 0}
              error={errors?.est_tolls}
            />
            <FormField
              label="Est. Mileage"
              name="est_mileage"
              type="number"
              required
              defaultValue={defaults?.est_mileage ?? 0}
              error={errors?.est_mileage}
            />
          </div>
        )}
      </div>
    </FormSection>
  );
}
