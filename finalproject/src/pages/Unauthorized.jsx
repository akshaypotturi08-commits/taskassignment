import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="auth-shell">
      <section className="panel auth-card">
        <h1>Access Denied</h1>
        <p>You do not have permission to open this page.</p>
        <Link className="link-button" to="/login">
          Back to Login
        </Link>
      </section>
    </div>
  );
}
