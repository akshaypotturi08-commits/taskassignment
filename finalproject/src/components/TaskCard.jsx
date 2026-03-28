import React from "react";
import { useTask } from "../context/TaskContext";
import AssignmentForm from "./AssignmentForm";
import { useState } from "react";
import TaskProofs from "./TaskProofs";

const TaskCard = React.memo(({ task }) => {
  const { state, dispatch } = useTask();
  const [loadingStatus, setLoadingStatus] = useState(false);

  const assignee = state.members.find(member => member.id === task.assignedTo);

  function handleStatusChange(status) {
    setLoadingStatus(true);

    setTimeout(() => {
      dispatch({
        type: "UPDATE_STATUS",
        payload: { taskId: task.id, status }
      });
      setLoadingStatus(false);
    }, 600);
  }

  return (
    <article className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`chip chip-${task.priority}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p>{task.description}</p>}

      <p>
        <strong>Status:</strong> {task.status.replace("_", " ")}
      </p>

      <p>
        <strong>Due:</strong> {task.dueDate || "No deadline"}
      </p>

      <p>
        <strong>Assigned:</strong> {assignee ? assignee.name : "Unassigned"}
      </p>

      <AssignmentForm task={task} />

      <label htmlFor={`status-${task.id}`}>Progress</label>
      <select
        id={`status-${task.id}`}
        value={task.status}
        onChange={e => handleStatusChange(e.target.value)}
        disabled={loadingStatus}
      >
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="review">Review</option>
        <option value="completed">Completed</option>
      </select>

      {loadingStatus && (
        <span className="inline-status">Saving progress...</span>
      )}

      <TaskProofs task={task} />
    </article>
  );
});

export default TaskCard;
