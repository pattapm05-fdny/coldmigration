import { Outlet, NavLink } from "react-router";

const reports = [
  { to: "/admin/reports/cost-coib", label: "Cost by COIB" },
  { to: "/admin/reports/cost-purpose", label: "Cost by Purpose" },
  { to: "/admin/reports/cost-fiscal", label: "Cost by Fiscal Year" },
  { to: "/admin/reports/cost-fiscal-summary", label: "Fiscal Summary" },
  { to: "/admin/reports/cost-destination", label: "Cost by Destination" },
  { to: "/admin/reports/cost-custom", label: "Custom Cost Report" },
  { to: "/admin/reports/cost-master", label: "Master Cost Report" },
  { to: "/admin/reports/requests-by-traveler", label: "Requests by Traveler" },
  { to: "/admin/reports/og-funded", label: "OG Funded Travel" },
  { to: "/admin/reports/other-funded", label: "Other Funded Travel" },
  { to: "/admin/reports/forest-travel", label: "Forest Travel" },
  { to: "/admin/reports/port-travel", label: "Port Travel" },
];

export default function ReportsLayout() {
  return (
    <div className="flex gap-6">
      <aside className="w-56 shrink-0 print:hidden">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Reports</h3>
        <nav className="space-y-1">
          {reports.map((r) => (
            <NavLink
              key={r.to}
              to={r.to}
              className={({ isActive }) =>
                `block text-sm px-3 py-1.5 rounded ${isActive ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`
              }
            >
              {r.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
