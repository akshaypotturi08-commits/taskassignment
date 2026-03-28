import { useTask } from "../context/TaskContext";
import { useAuth } from "../context/AuthContext";
import { useMemo } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function AdminPage() {
  const { state } = useTask();
  const { logout, user } = useAuth();
  const location = useLocation();

  const stats = useMemo(() => {
    const completed = state.tasks.filter(task => task.status === "completed").length;
    const inProgress = state.tasks.filter(task => task.status === "in_progress").length;
    const unassigned = state.tasks.filter(task => !task.assignedTo).length;

    return {
      total: state.tasks.length,
      completed,
      inProgress,
      unassigned
    };
  }, [state.tasks]);

  return (
    <div className="dashboard">
      <header className="top-bar">
        <div>
          <h1>Admin Dashboard</h1>
          <p>
            Signed in as <strong>{user?.name}</strong>
          </p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="stats-grid stats-main">
        <article className="panel">
          <h2>{stats.total}</h2>
          <p>Total Tasks</p>
        </article>
        <article className="panel">
          <h2>{stats.inProgress}</h2>
          <p>In Progress</p>
        </article>
        <article className="panel">
          <h2>{stats.completed}</h2>
          <p>Completed</p>
        </article>
        <article className="panel">
          <h2>{stats.unassigned}</h2>
          <p>Unassigned</p>
        </article>
      </section>

      <nav className="tab-nav" aria-label="Admin sections">
        <Link
          className={location.pathname.includes("/admin/tasks") ? "active" : ""}
          to="/admin/tasks"
        >
          Task View
        </Link>
        <Link
          className={location.pathname.includes("/admin/team") ? "active" : ""}
          to="/admin/team"
        >
          Team View
        </Link>
      </nav>

      <Outlet />
    </div>
  );
}
