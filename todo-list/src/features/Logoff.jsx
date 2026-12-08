import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function Logoff() {
  const { logout } = useAuth();
  const [isLoggingOff, setIsLoggingOff] = useState(false);

  async function handleLogoff() {
    setIsLoggingOff(true);

    const result = await logout();
    if (!result.success) {
      console.error(result.error);
    }

    setIsLoggingOff(false);
  }

  return (
    <button type="button" onClick={handleLogoff} disabled={isLoggingOff}>
      {isLoggingOff ? "Logging off..." : "Log Off"}
    </button>
  );
}

export default Logoff;
