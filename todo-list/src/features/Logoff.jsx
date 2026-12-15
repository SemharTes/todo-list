import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOff, setIsLoggingOff] = useState(false);

  async function handleLogoff() {
    setIsLoggingOff(true);
    const result = await logout();
    if (result.success) {
      navigate("/login");
    } else {
      console.error(result.error);
    }
    setIsLoggingOff(false);
  }

  return (
    <button
      className="btn btn-secondary"
      flex
      list-none
      gap-1
      p-0
      type="button"
      onClick={handleLogoff}
      disabled={isLoggingOff}
    >
      {isLoggingOff ? "Logging off..." : "Log Off"}
    </button>
  );
}

export default Logoff;
