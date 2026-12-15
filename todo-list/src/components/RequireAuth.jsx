import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true, state: { from: location } });
    }
  }, [isAuthenticated, navigate, location]);

  if (!isAuthenticated) {
    return (
      <p
        role="status"
        className="flex items-center justify-center gap-2 py-16 text-sm text-secondary"
      >
        <span className="spinner" />
        Redirecting to login...
      </p>
    );
  }

  return children;
}

export default RequireAuth;
