import { useState } from "react";
import { FormField, TextAreaField } from "~/components/ui/form-field";
import { FormSection } from "~/components/ui/form-section";
import type { TarEvent } from "~/types/tar";

export function EventForm({
  defaults,
  errors,
}: {
  defaults?: Partial<TarEvent> | null;
  errors?: Record<string, string>;
}) {
  const [travelType, setTravelType] = useState(defaults?.travel_type || "");
  const [eventType, setEventType] = useState(defaults?.event_type || "");

  const showEventType = travelType === "OT";
  const showSingleDate = travelType === "DT" || (travelType === "OT" && eventType === "SD");
  const showDateRange = travelType === "OT" && eventType === "MD";

  return (
    <FormSection title="Event Information">
      <div className="space-y-4">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Specify One: <span className="text-red-500">*</span>
          </span>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="travel_type"
                value="DT"
                checked={travelType === "DT"}
                onChange={(e) => setTravelType(e.target.value)}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Day Trip
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="travel_type"
                value="OT"
                checked={travelType === "OT"}
                onChange={(e) => setTravelType(e.target.value)}
                className="h-4 w-4 text-blue-600 border-gray-300"
              />
              Overnight Travel
            </label>
          </div>
          {errors?.travel_type && <p className="text-sm text-red-600 mt-1">{errors.travel_type}</p>}
        </div>

        {showEventType && (
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">
              Event Type: <span className="text-red-500">*</span>
            </span>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="event_type"
                  value="SD"
                  checked={eventType === "SD"}
                  onChange={(e) => setEventType(e.target.value)}
                  className="h-4 w-4 text-blue-600 border-gray-300"
                />
                Single Day Event
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="event_type"
                  value="MD"
                  checked={eventType === "MD"}
                  onChange={(e) => setEventType(e.target.value)}
                  className="h-4 w-4 text-blue-600 border-gray-300"
                />
                Multi-Day Event
              </label>
            </div>
            {errors?.event_type && <p className="text-sm text-red-600 mt-1">{errors.event_type}</p>}
          </div>
        )}

        <FormField
          label="Destination"
          name="destination"
          required
          maxLength={50}
          defaultValue={defaults?.destination ?? ""}
          error={errors?.destination}
        />

        {showSingleDate && (
          <FormField
            label="Event Date"
            name="event_date"
            type="date"
            defaultValue={defaults?.event_date ?? ""}
          />
        )}

        {showDateRange && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Event Date From"
              name="date_from"
              type="date"
              required
              defaultValue={defaults?.date_from ?? ""}
              error={errors?.date_from}
            />
            <FormField
              label="Event Date To"
              name="date_to"
              type="date"
              required
              defaultValue={defaults?.date_to ?? ""}
              error={errors?.date_to}
            />
          </div>
        )}

        <TextAreaField
          label="Purpose of Travel"
          name="purpose"
          required
          maxLength={1000}
          defaultValue={defaults?.purpose ?? ""}
          error={errors?.purpose}
        />

        <FormField
          label="Conference/Seminar Fee ($)"
          name="cost"
          type="number"
          required
          defaultValue={defaults?.cost ?? ""}
          error={errors?.cost}
        />

        <TextAreaField
          label="Car Rental Justification (if applicable)"
          name="car_rental_justification"
          maxLength={500}
          defaultValue={defaults?.car_rental_justification ?? ""}
          rows={3}
        />

        <TextAreaField
          label="Benefit to Department"
          name="benefit"
          required
          maxLength={1000}
          defaultValue={defaults?.benefit ?? ""}
          error={errors?.benefit}
        />
      </div>
    </FormSection>
  );
}
