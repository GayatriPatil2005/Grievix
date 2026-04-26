import { useMemo, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { setAuthUser } from "../state/auth.js";
import api from "../api/axios.js";
import styles from "./loginPage.module.css";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state && location.state.from) || "/";

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student",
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
      const response = await api.post('/auth/login', {
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role,
      });
      const { token, role: responseRole, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', responseRole || form.role);
      setAuthUser(user);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Email or password is incorrect");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.brandBlock}>
          <div className={styles.logo}>
            <img
              src="/grievix-logo.png"
              alt="Grievix logo"
              className={styles.logoImg}
            />
          </div>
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
            <p>Use your registered credentials.</p>
          </div>

          {error ? <div className={styles.error}>{error}</div> : null}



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
            Role
            <select
              className={styles.input}
              value={form.role}
              onChange={(e) =>
                setForm((s) => ({ ...s, role: e.target.value }))
              }
              required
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
            <Link to="/register">New user? Register here</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

