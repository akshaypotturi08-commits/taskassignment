/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from "react";

const TaskContext = createContext();

const initialState = {
  tasks: [
    {
      id: "t-100",
      title: "Refresh onboarding guide",
      description: "Update the setup instructions and add screenshots for the current UI.",
      priority: "medium",
      status: "in_progress",
      assignedTo: "u-102",
      dueDate: "2026-03-05",
      createdAt: "2026-02-20",
      updatedAt: "2026-02-22",
      proofs: []
    },
    {
      id: "t-101",
      title: "Add task filters",
      description: "Implement filtering by assignee, status, and due date on the admin task page.",
      priority: "high",
      status: "todo",
      assignedTo: "u-101",
      dueDate: "2026-03-02",
      createdAt: "2026-02-21",
      updatedAt: "2026-02-21",
      proofs: []
    }
  ],
  members: [
    {
      id: "u-101",
      role: "user",
      name: "Seetha Ram",
      email: "seetharam@gmail.com",
      title: "Frontend Engineer",
      team: "Product"
    },
    {
      id: "u-102",
      role: "user",
      name: "Emmanuel",
      email: "emmanuel@outlook.com",
      title: "UI Developer",
      team: "Design Ops"
    },
    {
      id: "u-103",
      role: "user",
      name: "Siddhu",
      email: "siddhu@gmail.com",
      title: "QA Analyst",
      team: "Quality"
    }
  ]
};

function updateTask(state, taskId, updater) {
  return state.tasks.map(task =>
    task.id === taskId ? { ...task, ...updater(task), updatedAt: new Date().toISOString().slice(0, 10) } : task
  );
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_MEMBER":
      return {
        ...state,
        members: [...state.members, action.payload]
      };

    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { ...action.payload, proofs: action.payload.proofs || [] }
        ]
      };

    case "ASSIGN_TASK":
      return {
        ...state,
        tasks: updateTask(state, action.payload.taskId, () => ({
          assignedTo: action.payload.memberId || null
        }))
      };

    case "UPDATE_STATUS":
      return {
        ...state,
        tasks: updateTask(state, action.payload.taskId, () => ({
          status: action.payload.status
        }))
      };

    case "SUBMIT_PROOF":
      return {
        ...state,
        tasks: updateTask(state, action.payload.taskId, task => {
          if (task.assignedTo !== action.payload.memberId) {
            return {};
          }

          return {
            proofs: [...(task.proofs || []), action.payload.proof]
          };
        })
      };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return <TaskContext.Provider value={{ state, dispatch }}>{children}</TaskContext.Provider>;
}

export function useTask() {
  return useContext(TaskContext);
}
