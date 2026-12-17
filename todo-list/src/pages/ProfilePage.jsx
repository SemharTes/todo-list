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
        console.error("Profile stats error:", err);
        setError("Couldn't load your statistics. Please try again.");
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
    <div className="space-y-6">
      <h2>Profile</h2>

      <section className="card">
        <h3>Account Information</h3>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-secondary">Email</dt>
            <dd className="font-medium break-all">{email}</dd>
          </div>
          <div>
            <dt className="text-sm text-secondary">Status</dt>
            <dd>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-sm font-medium text-accent">
                <span className="size-2 rounded-full bg-accent" />
                {isAuthenticated ? "Logged in" : "Logged out"}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <section className="card">
        <h3>Todo Statistics</h3>
        <div className="mt-4">
          {loading ? (
            <p
              role="status"
              className="flex items-center gap-2 text-sm text-secondary"
            >
              <span className="spinner" />
              Loading statistics...
            </p>
          ) : error ? (
            <p role="alert" className="alert-error">
              {error}
            </p>
          ) : todoStats.total === 0 ? (
            <div className="py-6 text-center">
              <p className="text-4xl" aria-hidden="true">
                📊
              </p>
              <p className="mt-2 text-sm text-secondary">
                No todos yet. Add some to see your stats!
              </p>
            </div>
          ) : (
            <>
              <ul className="grid grid-cols-3 gap-3">
                <li className="rounded-lg bg-slate-50 p-4 text-center">
                  <p className="text-2xl font-bold">{todoStats.total}</p>
                  <p className="text-sm text-secondary">Total</p>
                </li>
                <li className="rounded-lg bg-slate-50 p-4 text-center">
                  <p className="text-2xl font-bold text-accent">
                    {todoStats.completed}
                  </p>
                  <p className="text-sm text-secondary">Completed</p>
                </li>
                <li className="rounded-lg bg-slate-50 p-4 text-center">
                  <p className="text-2xl font-bold text-primary">
                    {todoStats.active}
                  </p>
                  <p className="text-sm text-secondary">Active</p>
                </li>
              </ul>

              <div className="mt-6">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">Completion</span>
                  <span className="font-semibold text-accent">
                    {completionPercentage}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Completion"
                  aria-valuenow={completionPercentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 overflow-hidden rounded-full bg-slate-200"
                >
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;
