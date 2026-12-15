import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const from = location.state?.from?.pathname || "/todos";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setAuthError("Email and password are required.");
      return;
    }
    setIsLoggingOn(true);
    setAuthError("");

    const result = await login(email, password);
    if (!result.success) {
      setAuthError(result.error);
    }

    setIsLoggingOn(false);
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="card space-y-6">
        <div className="text-center">
          <h2>Welcome back</h2>
          <p className="mt-1 text-sm text-secondary">
            Log on to manage your todos.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {authError && (
            <p role="alert" className="alert-error">
              {authError}
            </p>
          )}

          <div>
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={254}
            />
          </div>

          <div>
            <label htmlFor="password" className="label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              maxLength={128}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={isLoggingOn}
          >
            {isLoggingOn ? "Logging in..." : "Log On"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
