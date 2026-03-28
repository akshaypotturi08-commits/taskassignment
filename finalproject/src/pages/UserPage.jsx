import { useTask } from "../context/TaskContext";
import { useAuth } from "../context/AuthContext";
import { useMemo, useState } from "react";
import TaskProofs from "../components/TaskProofs";

export default function UserPage() {
  const { state, dispatch } = useTask();
  const { user, logout } = useAuth();
  const [savingTaskId, setSavingTaskId] = useState(null);

  const myTasks = useMemo(
    () => state.tasks.filter(task => task.assignedTo === user?.memberId),
    [state.tasks, user?.memberId]
  );

  const stats = useMemo(() => {
    const completed = myTasks.filter(task => task.status === "completed").length;
    const inProgress = myTasks.filter(task => task.status === "in_progress").length;

    return {
      total: myTasks.length,
      completed,
      inProgress
    };
  }, [myTasks]);

  function handleUpdateStatus(taskId, status) {
    setSavingTaskId(taskId);

    setTimeout(() => {
      dispatch({
        type: "UPDATE_STATUS",
        payload: { taskId, status }
      });
      setSavingTaskId(null);
    }, 500);
  }

  return (
    <div className="dashboard">
      <header className="top-bar">
        <div>
          <h1>User Dashboard</h1>
          <p>
            Welcome back, <strong>{user?.name}</strong>
          </p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="stats-grid stats-main">
        <article className="panel">
          <h2>{stats.total}</h2>
          <p>Assigned Tasks</p>
        </article>
        <article className="panel">
          <h2>{stats.inProgress}</h2>
          <p>In Progress</p>
        </article>
        <article className="panel">
          <h2>{stats.completed}</h2>
          <p>Completed</p>
        </article>
      </section>

      <section className="panel">
        <h2>My Work Queue</h2>

        {myTasks.length === 0 && <p>No tasks assigned yet.</p>}

        <div className="task-grid">
          {myTasks.map(task => (
            <article key={task.id} className="task-card">
              <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`chip chip-${task.priority}`}>
                  {task.priority}
                </span>
              </div>

              {task.description && <p>{task.description}</p>}

              <p>
                <strong>Due:</strong> {task.dueDate || "No deadline"}
              </p>

              <label htmlFor={`user-task-status-${task.id}`}>Update progress</label>
              <select
                id={`user-task-status-${task.id}`}
                value={task.status}
                onChange={e => handleUpdateStatus(task.id, e.target.value)}
                disabled={savingTaskId === task.id}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="completed">Completed</option>
              </select>

              {savingTaskId === task.id && (
                <span className="inline-status">Saving update...</span>
              )}

              <TaskProofs
                task={task}
                canSubmit
                memberId={user?.memberId}
              />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
