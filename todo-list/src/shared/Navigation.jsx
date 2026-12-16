import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function Navigation() {
  const { isAuthenticated } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-slate-100 hover:text-primary ${
      isActive ? "font-bold text-primary underline" : "text-secondary"
    }`;

  return (
    <nav>
      <ul className="flex list-none gap-1 p-0">
        <li>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </li>

        {isAuthenticated ? (
          <>
            <li>
              <NavLink to="/todos" className={navLinkClass}>
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
