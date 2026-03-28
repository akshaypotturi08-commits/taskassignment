import { useState } from "react";
import { useTask } from "../context/TaskContext";

export default function TaskForm() {
  const { dispatch } = useTask();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now().toString(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        dueDate: formData.dueDate || null,
        status: "todo",
        assignedTo: null,
        proofs: [],
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10)
      }
    });

    setFormData({
      title: "",
      description: "",
      priority: "medium",
      dueDate: ""
    });
  }

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <h2>Create Task</h2>

      <label htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        value={formData.title}
        onChange={e =>
          setFormData(current => ({ ...current, title: e.target.value }))
        }
        placeholder="Build profile overview page"
        required
      />

      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        value={formData.description}
        onChange={e =>
          setFormData(current => ({
            ...current,
            description: e.target.value
          }))
        }
        placeholder="Describe work details for the assignee"
        rows={3}
      />

      <div className="form-row">
        <div>
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={formData.priority}
            onChange={e =>
              setFormData(current => ({
                ...current,
                priority: e.target.value
              }))
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="task-due-date">Due date</label>
          <input
            id="task-due-date"
            type="date"
            value={formData.dueDate}
            onChange={e =>
              setFormData(current => ({
                ...current,
                dueDate: e.target.value
              }))
            }
          />
        </div>
      </div>

      <button type="submit">Add Task</button>
    </form>
  );
}
