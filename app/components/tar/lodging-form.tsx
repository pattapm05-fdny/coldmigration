import { useState } from "react";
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
  const [lodgingType, setLodgingType] = useState(defaults?.lodging_type || "HT");
  const showHotelFields = lodgingType === "HT" || lodgingType === "OL";

  const rate = defaults?.nightly_rate ?? 0;
  const rooms = defaults?.num_rooms ?? 1;
  const nights = defaults?.num_nights ?? 0;

  return (
    <FormSection title="Lodging Accommodations">
      <div className="space-y-4">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Lodging Type: <span className="text-red-500">*</span>
          </span>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="lodging_type"
                value="HT"
                checked={lodgingType === "HT"}
                onChange={(e) => setLodgingType(e.target.value)}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Hotel
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="lodging_type"
                value="OL"
                checked={lodgingType === "OL"}
                onChange={(e) => setLodgingType(e.target.value)}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Other Lodging Accommodations Provided
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="lodging_type"
                value="NO"
                checked={lodgingType === "NO"}
                onChange={(e) => setLodgingType(e.target.value)}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              None
            </label>
          </div>
          {errors?.lodging_type && (
            <p className="text-sm text-red-600 mt-1">{errors.lodging_type}</p>
          )}
        </div>

        {showHotelFields && (
          <>
            <FormField
              label="Specify Lodging"
              name="hotel_name"
              required
              defaultValue={defaults?.hotel_name ?? ""}
              error={errors?.hotel_name}
            />
            <FormField
              label="Phone"
              name="hotel_phone"
              type="tel"
              defaultValue={defaults?.hotel_phone ?? ""}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <FormField
                  label="Cost Per Room ($)"
                  name="nightly_rate"
                  type="number"
                  required
                  defaultValue={defaults?.nightly_rate ?? ""}
                  error={errors?.nightly_rate}
                />
                <span className="text-xs text-gray-500">/ Per Room</span>
              </div>
              <FormField
                label="# of Rooms"
                name="num_rooms"
                type="number"
                required
                defaultValue={defaults?.num_rooms ?? 1}
                error={errors?.num_rooms}
              />
              <FormField
                label="# of Night(s)"
                name="num_nights"
                type="number"
                required
                defaultValue={defaults?.num_nights ?? ""}
                error={errors?.num_nights}
              />
            </div>
            <p className="text-sm font-semibold text-red-600">
              Total Cost: ${(rate * rooms * nights).toFixed(2)}
            </p>
            <FormField
              label="GSA Per Diem Rate (Lodging)"
              name="gsa_per_diem_rate"
              type="number"
              required
              defaultValue={defaults?.gsa_per_diem_rate ?? ""}
              error={errors?.gsa_per_diem_rate}
            />
            <p className="text-sm text-blue-600">
              <a href="https://www.gsa.gov/travel/plan-book/per-diem-rates" target="_blank" rel="noopener noreferrer">
                View GSA Per Diem Rates
              </a>
            </p>
            <p className="text-xs text-gray-500">You must have external web access to visit this site.</p>
          </>
        )}
      </div>
    </FormSection>
  );
}
