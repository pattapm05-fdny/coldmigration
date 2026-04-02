import { NavLink } from "react-router";

export function AdminNav({ role }: { role: string }) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm px-3 py-1 rounded ${isActive ? "bg-blue-900 text-white" : "text-blue-100 hover:text-white hover:bg-blue-700"}`;

  return (
    <nav className="flex items-center gap-1">
      <NavLink to="/admin" end className={linkClass}>
        Dashboard
      </NavLink>
      <NavLink to="/admin/search" className={linkClass}>
        Search
      </NavLink>
      <NavLink to="/admin/reports" className={linkClass}>
        Reports
      </NavLink>
      <span className="text-blue-300 text-xs ml-2">
        {role === "readonly" ? "(Read Only)" : "(Admin)"}
      </span>
      <NavLink to="/logout" className="text-sm px-3 py-1 text-blue-200 hover:text-white">
        Logout
      </NavLink>
    </nav>
  );
}
