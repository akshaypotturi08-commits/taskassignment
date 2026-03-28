import { useMemo } from "react";

export default function TeamMemberCard({ member, tasks }) {
  const summary = useMemo(() => {
    const assigned = tasks.filter(task => task.assignedTo === member.id);
    const completed = assigned.filter(task => task.status === "completed").length;
    const inProgress = assigned.filter(task => task.status === "in_progress").length;

    return {
      total: assigned.length,
      completed,
      inProgress,
      completionRate: assigned.length
        ? Math.round((completed / assigned.length) * 100)
        : 0
    };
  }, [member.id, tasks]);

  return (
    <article className="panel member-card">
      <h3>{member.name}</h3>
      <p>{member.title}</p>
      <p>{member.team}</p>
      <p>{member.email}</p>

      <div className="stats-grid">
        <div>
          <strong>{summary.total}</strong>
          <span>Tasks</span>
        </div>
        <div>
          <strong>{summary.inProgress}</strong>
          <span>In Progress</span>
        </div>
        <div>
          <strong>{summary.completed}</strong>
          <span>Done</span>
        </div>
        <div>
          <strong>{summary.completionRate}%</strong>
          <span>Completion</span>
        </div>
      </div>
    </article>
  );
}
