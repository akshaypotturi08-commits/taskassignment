import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTask } from "../context/TaskContext";

export default function Login() {
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [memberId, setMemberId] = useState("u-101");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { state } = useTask();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const selectedMember = state.members.find(member => member.id === memberId);
    const result = await login(
      role,
      password,
      memberId,
      selectedMember?.name
    );

    if (!result.success) {
      setError(result.message);
      setIsSubmitting(false);
      return;
    }

    if (result.role === "admin") navigate("/admin/tasks");
    else navigate("/user");
  }

  return (
    <div className="auth-shell">
      <form className="panel auth-card" onSubmit={handleSubmit}>
        <h1>Task Assignment Portal</h1>
        <p>Choose your role to continue</p>

        <label htmlFor="role">Role</label>
        <select
          id="role"
          value={role}
          onChange={e => setRole(e.target.value)}
          required
        >
          <option value="">Select role</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>

        {role === "user" && (
          <>
            <label htmlFor="member-select">Team member</label>
            <select
              id="member-select"
              value={memberId}
              onChange={e => setMemberId(e.target.value)}
            >
              {state.members.map(member => (
                <option key={member.id} value={member.id}>
                  {member.name} ({member.team})
                </option>
              ))}
            </select>
          </>
        )}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Verifying..." : "Login"}
        </button>
      </form>
    </div>
  );
}
