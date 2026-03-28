import { useState } from "react";
import { useTask } from "../context/TaskContext";
import { useAuth } from "../context/AuthContext";
import TeamMemberCard from "../components/TeamMemberCard";

export default function AdminTeamView() {
  const { state, dispatch } = useTask();
  const { addUserAccount } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    team: "",
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function getNextMemberId() {
    const maxNumericId = state.members.reduce((maxId, member) => {
      const numericPart = Number.parseInt(member.id.replace("u-", ""), 10);
      return Number.isNaN(numericPart) ? maxId : Math.max(maxId, numericPart);
    }, 100);

    return `u-${maxNumericId + 1}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    const memberId = getNextMemberId();
    const result = await addUserAccount({
      name: formData.name,
      memberId,
      username: formData.username,
      password: formData.password
    });

    if (!result.success) {
      setError(result.message);
      setIsSubmitting(false);
      return;
    }

    dispatch({
      type: "ADD_MEMBER",
      payload: {
        id: memberId,
        role: "user",
        name: formData.name.trim(),
        email: formData.email.trim(),
        title: formData.title.trim(),
        team: formData.team.trim()
      }
    });

    setFormData({
      name: "",
      email: "",
      title: "",
      team: "",
      username: "",
      password: ""
    });
    setSuccess("New user added successfully.");
    setIsSubmitting(false);
  }

  return (
    <section className="stack-lg">
      <form className="panel form-grid" onSubmit={handleSubmit}>
        <h2>Add New User</h2>

        <label htmlFor="new-user-name">Name</label>
        <input
          id="new-user-name"
          value={formData.name}
          onChange={e =>
            setFormData(current => ({ ...current, name: e.target.value }))
          }
          placeholder="Enter full name"
          required
        />

        <label htmlFor="new-user-email">Email</label>
        <input
          id="new-user-email"
          type="email"
          value={formData.email}
          onChange={e =>
            setFormData(current => ({ ...current, email: e.target.value }))
          }
          placeholder="Enter email"
          required
        />

        <label htmlFor="new-user-title">Title</label>
        <input
          id="new-user-title"
          value={formData.title}
          onChange={e =>
            setFormData(current => ({ ...current, title: e.target.value }))
          }
          placeholder="Enter job title"
          required
        />

        <label htmlFor="new-user-team">Team</label>
        <input
          id="new-user-team"
          value={formData.team}
          onChange={e =>
            setFormData(current => ({ ...current, team: e.target.value }))
          }
          placeholder="Enter team name"
          required
        />

        <label htmlFor="new-user-username">Username</label>
        <input
          id="new-user-username"
          value={formData.username}
          onChange={e =>
            setFormData(current => ({ ...current, username: e.target.value }))
          }
          placeholder="Choose username"
          required
        />

        <label htmlFor="new-user-password">Password</label>
        <input
          id="new-user-password"
          type="password"
          value={formData.password}
          onChange={e =>
            setFormData(current => ({ ...current, password: e.target.value }))
          }
          placeholder="Set password"
          required
        />

        {error && <p className="error-text">{error}</p>}
        {success && <p className="inline-status">{success}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding..." : "Add User"}
        </button>
      </form>

      <section className="panel">
        <div className="split-row">
          <h2>Team Members</h2>
          <p>{state.members.length} people in active roster</p>
        </div>

        <div className="member-grid">
          {state.members.map(member => (
            <TeamMemberCard key={member.id} member={member} tasks={state.tasks} />
          ))}
        </div>
      </section>
    </section>
  );
}
