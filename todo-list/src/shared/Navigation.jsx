import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function Navigation() {
  const { isAuthenticated } = useAuth();

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? {
          fontWeight: "bold",
          textDecoration: "underline",
          color: "var(--color-primary)",
        }
      : {};

  return (
    <nav>
      <ul className="flex list-none gap-1 p-0">
        <li>
          <NavLink
            className="rounded-md px-3 py-1.5 text-sm text-secondary transition-colors hover:bg-slate-100 hover:text-primary"
            to="/about"
            style={navLinkStyle}
          >
            About
          </NavLink>
        </li>

        {isAuthenticated ? (
          <>
            <li>
              <NavLink
                className="rounded-md px-3 py-1.5 text-sm text-secondary transition-colors hover:bg-slate-100 hover:text-primary"
                to="/todos"
                style={navLinkStyle}
              >
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink
                className="rounded-md px-3 py-1.5 text-sm text-secondary transition-colors hover:bg-slate-100 hover:text-primary"
                to="/profile"
                style={navLinkStyle}
              >
                Profile
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <NavLink
              className="rounded-md px-3 py-1.5 text-sm text-secondary transition-colors hover:bg-slate-100 hover:text-primary"
              to="/login"
              style={navLinkStyle}
            >
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
