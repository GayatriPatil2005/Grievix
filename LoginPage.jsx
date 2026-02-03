import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { setAuthUser } from "../state/auth.js";
import styles from "./loginPage.module.css";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state && location.state.from) || "/";

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student",
    name: ""
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    return form.email.trim().length > 3 && form.password.trim().length >= 4;
  }, [form.email, form.password]);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!canSubmit) {
      setError("Please enter a valid email and password (min 4 characters).");
      return;
    }

    setIsSubmitting(true);
    try {
      const name = form.name.trim() || form.email.split("@")[0] || "Student";
      setAuthUser({
        id: crypto.randomUUID(),
        name,
        email: form.email.trim().toLowerCase(),
        role: form.role
      });
      navigate(from, { replace: true });
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.brandBlock}>
          <div className={styles.logo}>G</div>
          <div>
            <div className={styles.brandName}>Grievix</div>
            <div className={styles.brandTag}>
              Digital Complaint Management System for College
            </div>
          </div>
        </div>

        <div className={styles.pitch}>
          <h1>Raise complaints. Track status. Get resolution.</h1>
          <p>
            A simple portal for students to submit grievances and follow up
            with the grievance cell.
          </p>
          <div className={styles.badges}>
            <span className={styles.badge}>Anonymous option</span>
            <span className={styles.badge}>Priority &amp; category</span>
            <span className={styles.badge}>Status timeline</span>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <form className={styles.card} onSubmit={onSubmit}>
          <div className={styles.cardHeader}>
            <h2>Login</h2>
            <p>Use your college credentials (demo only).</p>
          </div>

          {error ? <div className={styles.error}>{error}</div> : null}

          <label className={styles.label}>
            Name (optional)
            <input
              className={styles.input}
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              placeholder="e.g., Aditi Sharma"
              autoComplete="name"
            />
          </label>

          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              value={form.email}
              onChange={(e) =>
                setForm((s) => ({ ...s, email: e.target.value }))
              }
              placeholder="you@college.edu"
              type="email"
              autoComplete="email"
              required
            />
          </label>

          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              value={form.password}
              onChange={(e) =>
                setForm((s) => ({ ...s, password: e.target.value }))
              }
              placeholder="••••"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          <label className={styles.label}>
            Login as
            <select
              className={styles.input}
              value={form.role}
              onChange={(e) =>
                setForm((s) => ({ ...s, role: e.target.value }))
              }
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            className={styles.submit}
            disabled={!canSubmit || isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>

          <div className={styles.helper}>
            Tip: enter any email + password (min 4 chars). This is a
            frontend-only demo.
          </div>
        </form>
      </div>
    </div>
  );
}

