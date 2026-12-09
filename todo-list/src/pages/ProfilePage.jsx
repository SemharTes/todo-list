import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

function ProfilePage() {
  const { email, token, isAuthenticated } = useAuth();
  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError("");

        const options = {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        };

        let allTasks = [];
        let page = 1;
        let hasNext = true;

        while (hasNext) {
          const response = await fetch(
            `/api/tasks?page=${page}&limit=100`,
            options,
          );

          if (response.status === 401) {
            throw new Error("Unauthorized");
          }

          if (!response.ok) {
            throw new Error("Failed to fetch todos");
          }

          const todos = await response.json();
          allTasks = [...allTasks, ...todos.tasks];
          hasNext = todos.pagination.hasNext;
          page++;
        }

        // Calculate statistics
        const total = allTasks.length;
        const completed = allTasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionPercentage =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  return (
    <div>
      <h2>Profile</h2>

      <section>
        <h3>Account Information</h3>
        <p>Email: {email}</p>
        <p>Status: {isAuthenticated ? "Logged in" : "Logged out"}</p>
      </section>

      <section>
        <h3>Todo Statistics</h3>
        {loading ? (
          <p>Loading statistics...</p>
        ) : error ? (
          <p>{error}</p>
        ) : todoStats.total === 0 ? (
          <p>No todos yet. Add some to see your stats!</p>
        ) : (
          <ul>
            <li>Total: {todoStats.total}</li>
            <li>Completed: {todoStats.completed}</li>
            <li>Active: {todoStats.active}</li>
            <li>Completion: {completionPercentage}%</li>
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
