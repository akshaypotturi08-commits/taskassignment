import { useMemo, useState } from "react";
import { useTask } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

export default function AdminTasksView() {
  const { state } = useTask();
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    if (filter === "all") return state.tasks;
    if (filter === "unassigned") {
      return state.tasks.filter(task => !task.assignedTo);
    }
    return state.tasks.filter(task => task.status === filter);
  }, [filter, state.tasks]);

  return (
    <section className="stack-lg">
      <TaskForm />

      <div className="panel">
        <div className="split-row">
          <h2>Task Board</h2>
          <select
            aria-label="Filter tasks by status"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="review">Review</option>
            <option value="completed">Completed</option>
            <option value="unassigned">Unassigned</option>
          </select>
        </div>

        {filteredTasks.length === 0 && <p>No tasks match this filter.</p>}

        <div className="task-grid">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </section>
  );
}
