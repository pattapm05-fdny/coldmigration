import type { TarRequestFull } from "~/types/tar";

function currency(val?: number | null) {
  if (val == null) return "-";
  return `$${val.toFixed(2)}`;
}

export function PrintLayout({
  data,
  variant = "standard",
}: {
  data: TarRequestFull;
  variant?: "standard" | "mayor" | "checklist";
}) {
  const { request: req, event, travelInfo, travelModes, lodging, otherCosts, fiscalImpact, documents, additionalTravelers } = data;

  if (variant === "checklist") {
    return (
      <div className="print-layout p-8 max-w-4xl mx-auto">
        <h1 className="text-xl font-bold text-center mb-6">Travel Approval Checklist</h1>
        <p className="text-sm mb-4">TAR #: {req.tar_number} | Traveler: {req.traveler_fname} {req.traveler_lname}</p>
        <table className="w-full border-collapse text-sm">
          <tbody>
            {[
              "Travel Approval Request Form completed",
              "Event/destination information provided",
              "Travel dates and transportation mode specified",
              "Lodging information provided (if overnight)",
              "Cost estimates completed",
              "Fiscal impact/funding source identified",
              "Supporting documents attached",
              "Supervisor approval obtained",
              "Terms and conditions accepted",
            ].map((item, i) => (
              <tr key={i} className="border-b">
                <td className="py-2 px-3 w-8">
                  <span className="inline-block w-4 h-4 border border-gray-400" />
                </td>
                <td className="py-2 px-3">{item}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 flex gap-8">
          <div className="flex-1 border-t border-black pt-1 text-sm">Signature</div>
          <div className="w-32 border-t border-black pt-1 text-sm">Date</div>
        </div>
        <button onClick={() => window.print()} className="mt-6 py-2 px-4 bg-blue-600 text-white rounded text-sm print:hidden">
          Print
        </button>
      </div>
    );
  }

  const isMayor = variant === "mayor";

  return (
    <div className="print-layout p-8 max-w-4xl mx-auto text-sm">
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold">
          {isMayor ? "Travel Authorization — Executive Summary" : "Travel Approval Request"}
        </h1>
        <p className="text-gray-600">TAR #: {req.tar_number} | Status: {req.status}</p>
      </div>

      <section className="mb-4">
        <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Traveler Information</h2>
        <div className="grid grid-cols-3 gap-2">
          <div><strong>Name:</strong> {req.traveler_fname} {req.traveler_lname}</div>
          <div><strong>Title:</strong> {req.traveler_title || "-"}</div>
          <div><strong>Email:</strong> {req.traveler_email}</div>
          <div><strong>Phone:</strong> {req.traveler_phone || "-"}</div>
          <div><strong>Reference:</strong> {req.traveler_reference || "-"}</div>
        </div>
        {(req.preparer_fname || req.preparer_lname) && (
          <div className="mt-2">
            <strong>Preparer:</strong> {req.preparer_fname} {req.preparer_lname}
            {req.preparer_email && ` (${req.preparer_email})`}
          </div>
        )}
      </section>

      {event && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Event Information</h2>
          <div className="grid grid-cols-3 gap-2">
            <div><strong>Type:</strong> {event.travel_type === "DT" ? "Day Trip" : "Overnight"}</div>
            <div><strong>Destination:</strong> {event.destination}</div>
            <div><strong>Dates:</strong> {event.date_from} — {event.date_to}</div>
            <div className="col-span-3"><strong>Purpose:</strong> {event.purpose}</div>
            <div><strong>Fee:</strong> {currency(event.cost)}</div>
            <div className="col-span-2"><strong>Benefit:</strong> {event.benefit}</div>
          </div>
        </section>
      )}

      {travelInfo && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Travel Information</h2>
          <div className="grid grid-cols-3 gap-2">
            <div><strong>Depart:</strong> {travelInfo.departure_date} {travelInfo.departure_time}</div>
            <div><strong>Return:</strong> {travelInfo.return_date} {travelInfo.return_time}</div>
            <div><strong>Mode:</strong> {travelModes.map((m) => m.mode_type).join(", ") || "-"}</div>
          </div>
        </section>
      )}

      {lodging && !isMayor && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Lodging</h2>
          <div className="grid grid-cols-3 gap-2">
            <div><strong>Hotel:</strong> {lodging.hotel_name || "-"}</div>
            <div><strong>Check-in:</strong> {lodging.check_in_date}</div>
            <div><strong>Check-out:</strong> {lodging.check_out_date}</div>
            <div><strong>Rate:</strong> {currency(lodging.nightly_rate)}/night x {lodging.num_nights}</div>
          </div>
        </section>
      )}

      {otherCosts && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Cost Summary</h2>
          <table className="w-full border-collapse">
            <tbody>
              {[
                ["Airfare", otherCosts.airfare], ["Train", otherCosts.train], ["Bus", otherCosts.bus],
                ["Taxi", otherCosts.taxi], ["Car Rental", otherCosts.car_rental], ["Fuel", otherCosts.fuel],
                ["Tolls", otherCosts.tolls], ["Parking", otherCosts.parking], ["Lodging", otherCosts.lodging_cost],
                ["Meals", otherCosts.meals], ["Registration", otherCosts.registration], ["Misc", otherCosts.misc],
              ]
                .filter(([, v]) => (v as number) > 0)
                .map(([label, val]) => (
                  <tr key={label as string} className="border-b">
                    <td className="py-1 px-2">{label}</td>
                    <td className="py-1 px-2 text-right">{currency(val as number)}</td>
                  </tr>
                ))}
              <tr className="font-bold border-t-2">
                <td className="py-1 px-2">Total</td>
                <td className="py-1 px-2 text-right">{currency(otherCosts.total)}</td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {fiscalImpact && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Fiscal Impact</h2>
          <div className="grid grid-cols-3 gap-2">
            <div><strong>Source:</strong> {fiscalImpact.funding_source || "-"}</div>
            <div><strong>Budget Code:</strong> {fiscalImpact.budget_code || "-"}</div>
            <div><strong>Amount:</strong> {currency(fiscalImpact.amount)}</div>
          </div>
        </section>
      )}

      {additionalTravelers.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold border-b border-gray-300 pb-1 mb-2">Additional Travelers</h2>
          <ul>
            {additionalTravelers.map((t) => (
              <li key={t.id}>{t.fname} {t.lname}{t.email ? ` (${t.email})` : ""}</li>
            ))}
          </ul>
        </section>
      )}

      {!isMayor && (
        <section className="mt-8 flex gap-8">
          <div className="flex-1 border-t border-black pt-1">Traveler Signature</div>
          <div className="flex-1 border-t border-black pt-1">Supervisor Signature</div>
          <div className="w-28 border-t border-black pt-1">Date</div>
        </section>
      )}

      <button onClick={() => window.print()} className="mt-6 py-2 px-4 bg-blue-600 text-white rounded text-sm print:hidden">
        Print
      </button>
    </div>
  );
}
