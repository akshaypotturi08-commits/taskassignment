import { useTask } from "../context/TaskContext";
import { useState } from "react";

export default function AssignmentForm({ task }) {
  const { state, dispatch } = useTask();
  const [loading, setLoading] = useState(false);

  function handleAssign(memberId) {
    setLoading(true);

    setTimeout(() => {
      dispatch({
        type: "ASSIGN_TASK",
        payload: { taskId: task.id, memberId }
      });
      setLoading(false);
    }, 800);
  }

  return (
    <div className="assign-wrap">
      <label htmlFor={`assign-${task.id}`}>Assignee</label>
      <select
        id={`assign-${task.id}`}
        value={task.assignedTo || ""}
        onChange={e => handleAssign(e.target.value)}
        disabled={loading}
      >
        <option value="">Unassigned</option>

        {state.members.map(member => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>

      {loading && <span className="inline-status">Updating assignment...</span>}
    </div>
  );
}
