import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import styles from "./loginPage.module.css"; // Reuse login styles for consistency

export function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    // Student fields
    rollNo: "",
    mobile: "",
    division: "",
    branch: "",
    year: "",
    // Faculty fields
    department: ""
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    const baseFields = form.name.trim().length > 0 && 
                       form.email.trim().length > 3 && 
                       form.password.trim().length >= 4;
    
    if (form.role === "student") {
      return baseFields && 
             form.rollNo.trim().length > 0 && 
             form.mobile.trim().length > 0 && 
             form.division.trim().length > 0 && 
             form.branch.trim().length > 0 && 
             form.year.toString().trim().length > 0;
    } else if (form.role === "faculty") {
      return baseFields && form.department.trim().length > 0;
    }
    
    return baseFields;
  }, [form.name, form.email, form.password, form.role, form.rollNo, form.mobile, form.division, form.branch, form.year, form.department]);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!canSubmit) {
      setError("Please fill all required fields and ensure password is at least 4 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const requestBody = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role
      };

      // Add role-specific fields
      if (form.role === "student") {
        requestBody.rollNo = form.rollNo.trim();
        requestBody.mobile = form.mobile.trim();
        requestBody.division = form.division.trim();
        requestBody.branch = form.branch.trim();
        requestBody.year = form.year;
      } else if (form.role === "faculty") {
        requestBody.department = form.department.trim();
      }

      await api.post('/auth/register', requestBody);
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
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
          <h1>Join Grievix</h1>
          <p>
            Create your account to start submitting and tracking complaints.
          </p>
        </div>
      </div>

      <div className={styles.right}>
        <form className={styles.card} onSubmit={onSubmit}>
          <div className={styles.cardHeader}>
            <h2>Register</h2>
            <p>Create a new account.</p>
          </div>

          {error && <div className={styles.error}>{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: '1rem' }}>{success}</div>}

          <label className={styles.label}>
            Name
            <input
              className={styles.input}
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              placeholder="e.g., Aditi Sharma"
              autoComplete="name"
              required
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
              autoComplete="new-password"
              required
            />
          </label>

          <label className={styles.label}>
            Role
            <select
              className={styles.input}
              value={form.role}
              onChange={(e) =>
                setForm((s) => ({ 
                  ...s, 
                  role: e.target.value,
                  // Clear conditional fields when role changes
                  rollNo: "",
                  mobile: "",
                  division: "",
                  branch: "",
                  year: "",
                  department: ""
                }))
              }
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>
          </label>

          {/* Student-specific fields */}
          {form.role === "student" && (
            <>
              <label className={styles.label}>
                Roll No
                <input
                  className={styles.input}
                  value={form.rollNo}
                  onChange={(e) => setForm((s) => ({ ...s, rollNo: e.target.value }))}
                  placeholder="e.g., 21BCS001"
                  required
                />
              </label>

              <label className={styles.label}>
                Mobile
                <input
                  className={styles.input}
                  value={form.mobile}
                  onChange={(e) => setForm((s) => ({ ...s, mobile: e.target.value }))}
                  placeholder="e.g., 9876543210"
                  type="tel"
                  required
                />
              </label>

              <label className={styles.label}>
                Division
                <input
                  className={styles.input}
                  value={form.division}
                  onChange={(e) => setForm((s) => ({ ...s, division: e.target.value }))}
                  placeholder="e.g., A"
                  required
                />
              </label>

              <label className={styles.label}>
                Branch
                <input
                  className={styles.input}
                  value={form.branch}
                  onChange={(e) => setForm((s) => ({ ...s, branch: e.target.value }))}
                  placeholder="e.g., Computer Science"
                  required
                />
              </label>

              <label className={styles.label}>
                Year
                <input
                  className={styles.input}
                  value={form.year}
                  onChange={(e) => setForm((s) => ({ ...s, year: e.target.value }))}
                  placeholder="e.g., 2"
                  type="number"
                  min="1"
                  max="5"
                  required
                />
              </label>
            </>
          )}

          {/* Faculty-specific fields */}
          {form.role === "faculty" && (
            <label className={styles.label}>
              Department
              <input
                className={styles.input}
                value={form.department}
                onChange={(e) => setForm((s) => ({ ...s, department: e.target.value }))}
                placeholder="e.g., Computer Science"
                required
              />
            </label>
          )}

          <button
            className={styles.submit}
            disabled={!canSubmit || isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>

          <div className={styles.helper}>
            Already have an account? <a href="/login">Login here</a>.
          </div>
        </form>
      </div>
    </div>
  );
}
