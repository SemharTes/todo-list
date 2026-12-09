import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

function ProfilePage() {
  const { email, token } = useAuth();
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({ limit: 100 });
        const resp = await fetch(`/api/tasks?${params}`, {
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        });

        if (resp.status === 401) {
          throw new Error("Unauthorized");
        }

        if (!resp.ok) {
          throw new Error("Failed to fetch todos.");
        }

        const { tasks } = await resp.json();
        const completed = tasks.filter((task) => task.isCompleted).length;
        setStats({
          total: tasks.length,
          completed,
          active: tasks.length - completed,
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchStats();
    }
  }, [token]);

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {email}</p>

      <section>
        <h3>Todo Statistics</h3>
        {isLoading && <p>Loading statistics...</p>}
        {error && <p>{error}</p>}
        {!isLoading && !error && (
          <ul>
            <li>Total: {stats.total}</li>
            <li>Completed: {stats.completed}</li>
            <li>Active: {stats.active}</li>
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
