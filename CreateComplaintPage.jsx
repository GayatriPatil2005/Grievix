import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createComplaint } from "../state/complaints.js";
import { getAuthUser } from "../state/auth.js";
import styles from "./page.module.css";

const categories = [
  "Infrastructure",
  "Academics",
  "Hostel",
  "Ragging",
  "Harassment",
  "Other"
];

const priorities = ["Low", "Medium", "High"];

export function CreateComplaintPage() {
  const navigate = useNavigate();
  const user = getAuthUser();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Infrastructure",
    priority: "Medium",
    isAnonymous: false
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    return form.title.trim().length >= 4 && form.description.trim().length >= 10;
  }, [form.title, form.description]);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!canSubmit) {
      setError("Please enter a title (min 4) and description (min 10).");
      return;
    }
    setIsSubmitting(true);
    try {
      const created = createComplaint({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
        isAnonymous: form.isAnonymous,
        // createdBy is stored internally for privacy; UI can still show "anonymous"
        createdBy: user?.email ?? null
      });
      navigate(`/complaints/${created.id}`);
    } catch {
      setError("Could not submit complaint. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.h1}>New Complaint</h1>
          <p className={styles.sub}>
            Submit a grievance. You can choose to stay anonymous.
          </p>
        </div>
      </div>

      <form className={styles.card} onSubmit={onSubmit}>
        {error ? <div className={styles.error}>{error}</div> : null}

        <div className={styles.formGrid}>
          <label className={styles.label}>
            Title
            <input
              className={styles.input}
              value={form.title}
              onChange={(e) =>
                setForm((s) => ({ ...s, title: e.target.value }))
              }
              placeholder="Short summary of the issue"
              required
            />
          </label>

          <label className={styles.label}>
            Category
            <select
              className={styles.input}
              value={form.category}
              onChange={(e) =>
                setForm((s) => ({ ...s, category: e.target.value }))
              }
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.label}>
            Priority
            <select
              className={styles.input}
              value={form.priority}
              onChange={(e) =>
                setForm((s) => ({ ...s, priority: e.target.value }))
              }
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={form.isAnonymous}
              onChange={(e) =>
                setForm((s) => ({ ...s, isAnonymous: e.target.checked }))
              }
            />
            Submit anonymously
          </label>

          <label className={styles.labelWide}>
            Description
            <textarea
              className={styles.textarea}
              value={form.description}
              onChange={(e) =>
                setForm((s) => ({ ...s, description: e.target.value }))
              }
              placeholder="Explain the problem clearly, include location/date/people involved if relevant."
              rows={7}
              required
            />
          </label>
        </div>

        <div className={styles.formActions}>
          <button
            className={styles.secondaryButton}
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
            className={styles.primaryButton}
            type="submit"
            disabled={!canSubmit || isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Complaint"}
          </button>
        </div>
      </form>
    </div>
  );
}

