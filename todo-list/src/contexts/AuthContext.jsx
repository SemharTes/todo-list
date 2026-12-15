import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  const login = async (email, password) => {
    try {
      const response = await fetch("/api/users/logon", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.status === 200 && data.email && data.csrfToken) {
        setEmail(data.email);
        setToken(data.csrfToken);
        return { success: true };
      }
      return {
        success: false,
        error: "Invalid email or password.",
      };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error: "Unable to log in right now. Please try again.",
      };
    }
  };

  const logout = async () => {
    if (!token) {
      setEmail("");
      setToken("");
      return { success: true };
    }

    try {
      const response = await fetch("/api/users/logoff", {
        method: "POST",
        headers: {
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
      });

      if (!response.ok) {
        return { success: false, error: "Logout failed. Please try again." };
      }
      return { success: true };
    } catch (error) {
      console.error("Logout error:", error);
      return {
        success: false,
        error: "Logout failed. Please try again.",
      };
    } finally {
      setEmail("");
      setToken("");
    }
  };

  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
