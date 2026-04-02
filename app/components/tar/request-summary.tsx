import { Link } from "react-router";
import type { TarRequestFull } from "~/types/tar";
import { StatusBadge } from "~/components/ui/status-badge";

function Section({
  title,
  editPath,
  canEdit,
  children,
}: {
  title: string;
  editPath?: string;
  canEdit?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <h3 className="text-base font-medium text-gray-900">{title}</h3>
        {editPath && canEdit && (
          <Link to={editPath} className="text-sm text-blue-600 hover:text-blue-500">
            Edit
          </Link>
        )}
      </div>
      <div className="px-6 py-4">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string | number | null }) {
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 uppercase">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900">{value || "-"}</dd>
    </div>
  );
}

function currency(val?: number | null) {
  if (val == null) return "-";
  return `$${val.toFixed(2)}`;
}

export function RequestSummary({
  data,
  basePath,
  canEdit = true,
}: {
  data: TarRequestFull;
  basePath: string;
  canEdit?: boolean;
}) {
  const { request: req, event, travelInfo, travelModes, lodging, otherCosts, fiscalImpact, documents, additionalTravelers } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {req.tar_number || "Draft Request"}
          </h2>
          <p className="text-sm text-gray-500">
            {req.traveler_fname} {req.traveler_lname}
          </p>
        </div>
        <StatusBadge status={req.status} />
      </div>

      {/* Personnel */}
      <Section title="Traveler Information" editPath={`${basePath}/edit`} canEdit={canEdit}>
        <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Field label="Name" value={`${req.traveler_fname} ${req.traveler_lname}`} />
          <Field label="Title" value={req.traveler_title} />
          <Field label="Email" value={req.traveler_email} />
          <Field label="Phone" value={req.traveler_phone} />
          <Field label="Reference #" value={req.traveler_reference} />
        </dl>
        {(req.preparer_fname || req.preparer_lname) && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Preparer</h4>
            <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Field label="Name" value={`${req.preparer_fname || ""} ${req.preparer_lname || ""}`.trim()} />
              <Field label="Email" value={req.preparer_email} />
              <Field label="Phone" value={req.preparer_phone} />
            </dl>
          </div>
        )}
      </Section>

      {/* Event Info */}
      <Section title="Event Information" editPath={`${basePath}/event`} canEdit={canEdit}>
        {event ? (
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Travel Type" value={event.travel_type === "DT" ? "Day Trip" : event.travel_type === "OT" ? "Overnight Travel" : null} />
            {event.event_type && (
              <Field label="Event Type" value={event.event_type === "SD" ? "Single Day" : "Multi-Day"} />
            )}
            <Field label="Destination" value={event.destination} />
            {event.event_date && <Field label="Event Date" value={event.event_date} />}
            {event.date_from && <Field label="Date From" value={event.date_from} />}
            {event.date_to && <Field label="Date To" value={event.date_to} />}
            <Field label="Purpose" value={event.purpose} />
            <Field label="Conference/Seminar Fee" value={currency(event.cost)} />
            <Field label="Benefit to Department" value={event.benefit} />
            {event.car_rental_justification && (
              <Field label="Car Rental Justification" value={event.car_rental_justification} />
            )}
          </dl>
        ) : (
          <p className="text-sm text-gray-500 italic">Not yet completed</p>
        )}
      </Section>

      {/* Travel Info */}
      <Section title="Travel Information" editPath={`${basePath}/travel`} canEdit={canEdit}>
        {travelInfo ? (
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Departure Date" value={travelInfo.departure_date} />
            <Field label="Departure Time" value={travelInfo.departure_time} />
            <Field label="Return Date" value={travelInfo.return_date} />
            <Field label="Return Time" value={travelInfo.return_time} />
            <Field label="Daily Return" value={travelInfo.daily_return === "Y" ? "Yes" : "No"} />
            {travelModes.length > 0 && (
              <Field label="Travel Modes" value={travelModes.map((m) => m.mode_type).join(", ")} />
            )}
          </dl>
        ) : (
          <p className="text-sm text-gray-500 italic">Not yet completed</p>
        )}
      </Section>

      {/* Lodging */}
      <Section title="Lodging Information" editPath={`${basePath}/lodging`} canEdit={canEdit}>
        {lodging ? (
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Hotel Name" value={lodging.hotel_name} />
            <Field label="Address" value={lodging.hotel_address} />
            <Field label="City" value={lodging.hotel_city} />
            <Field label="State" value={lodging.hotel_state} />
            <Field label="Check-in" value={lodging.check_in_date} />
            <Field label="Check-out" value={lodging.check_out_date} />
            <Field label="Nightly Rate" value={currency(lodging.nightly_rate)} />
            <Field label="# Nights" value={lodging.num_nights} />
          </dl>
        ) : (
          <p className="text-sm text-gray-500 italic">Not yet completed</p>
        )}
      </Section>

      {/* Other Costs */}
      <Section title="Other Costs" editPath={`${basePath}/costs`} canEdit={canEdit}>
        {otherCosts ? (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Field label="Airfare" value={currency(otherCosts.airfare)} />
            <Field label="Train" value={currency(otherCosts.train)} />
            <Field label="Bus" value={currency(otherCosts.bus)} />
            <Field label="Taxi" value={currency(otherCosts.taxi)} />
            <Field label="Car Rental" value={currency(otherCosts.car_rental)} />
            <Field label="Fuel" value={currency(otherCosts.fuel)} />
            <Field label="Tolls" value={currency(otherCosts.tolls)} />
            <Field label="Parking" value={currency(otherCosts.parking)} />
            <Field label="Lodging" value={currency(otherCosts.lodging_cost)} />
            <Field label="Meals" value={currency(otherCosts.meals)} />
            <Field label="Registration" value={currency(otherCosts.registration)} />
            <Field label="Misc" value={currency(otherCosts.misc)} />
            <Field label="Total" value={currency(otherCosts.total)} />
          </dl>
        ) : (
          <p className="text-sm text-gray-500 italic">Not yet completed</p>
        )}
      </Section>

      {/* Fiscal Impact */}
      <Section title="Fiscal Impact" editPath={`${basePath}/fiscal`} canEdit={canEdit}>
        {fiscalImpact ? (
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="Funding Source" value={fiscalImpact.funding_source} />
            <Field label="Budget Code" value={fiscalImpact.budget_code} />
            <Field label="COIB Code" value={fiscalImpact.coib_code} />
            <Field label="Fiscal Year" value={fiscalImpact.fiscal_year} />
            <Field label="Amount" value={currency(fiscalImpact.amount)} />
            <Field label="Notes" value={fiscalImpact.notes} />
          </dl>
        ) : (
          <p className="text-sm text-gray-500 italic">Not yet completed</p>
        )}
      </Section>

      {/* Documents */}
      <Section title="Support Documents" editPath={`${basePath}/documents`} canEdit={canEdit}>
        {documents.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {documents.map((doc) => (
              <li key={doc.id} className="py-2 flex items-center justify-between">
                <span className="text-sm text-gray-900">{doc.doc_name}</span>
                <span className="text-xs text-gray-500">{doc.doc_type}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic">No documents uploaded</p>
        )}
      </Section>

      {/* Additional Travelers */}
      <Section title="Additional Travelers" editPath={`${basePath}/travelers`} canEdit={canEdit}>
        {additionalTravelers.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {additionalTravelers.map((t) => (
              <li key={t.id} className="py-2">
                <span className="text-sm text-gray-900">{t.fname} {t.lname}</span>
                {t.email && <span className="text-xs text-gray-500 ml-2">{t.email}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic">No additional travelers</p>
        )}
      </Section>
    </div>
  );
}
