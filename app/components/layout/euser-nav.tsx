import { NavLink } from "react-router";

export function EuserNav({ requestId, name }: { requestId: number; name: string }) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm px-3 py-1 rounded ${isActive ? "bg-blue-900 text-white" : "text-blue-100 hover:text-white hover:bg-blue-700"}`;

  return (
    <nav className="flex items-center gap-1">
      <NavLink to={`/euser/request/${requestId}`} end className={linkClass}>
        My Request
      </NavLink>
      <NavLink to="/faq" className={linkClass}>
        FAQ
      </NavLink>
      <span className="text-blue-300 text-xs ml-2">{name}</span>
      <NavLink to="/logout" className="text-sm px-3 py-1 text-blue-200 hover:text-white">
        Logout
      </NavLink>
    </nav>
  );
}
