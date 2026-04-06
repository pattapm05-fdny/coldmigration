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
    <FormSection title="Supplemental Accommodations">
      <p className="text-sm text-red-500 mb-4">All costs are totals for all travelers involved</p>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Car Rental:</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">$</span>
              <input
                name="car_rental"
                type="number"
                step="0.01"
                min="0"
                defaultValue={defaults?.car_rental ?? 0}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meals:</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">$</span>
              <input
                name="meals"
                type="number"
                step="0.01"
                min="0"
                defaultValue={defaults?.meals ?? 0}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ground Transportation:</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">$</span>
              <input
                name="ground_transportation"
                type="number"
                step="0.01"
                min="0"
                defaultValue={defaults?.ground_transportation ?? 0}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Other:</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">$</span>
              <input
                name="other_cost"
                type="number"
                step="0.01"
                min="0"
                defaultValue={defaults?.other_cost ?? 0}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-red-500 mb-1">Please specify Other Costs</label>
          <textarea
            name="other_description"
            defaultValue={defaults?.other_description ?? ""}
            maxLength={200}
            rows={4}
            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">200 characters max</p>
        </div>
      </div>
    </FormSection>
  );
}
