import { useMemo, useState } from "react";
import {
  listComplaintsForFaculty,
  listComplaintsForStudent
} from "../state/complaints.js";
import { getAuthUser } from "../state/auth.js";
import { ComplaintTable } from "../ui/ComplaintTable.jsx";
import styles from "./page.module.css";

const statuses = ["All", "Submitted", "In Review", "Resolved", "Rejected"];

export function MyComplaintsPage() {
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const user = getAuthUser();
  const isFaculty = user && (user.role === "faculty" || user.role === "admin");

  const baseComplaints = useMemo(() => {
    if (!user) return [];
    if (isFaculty) return listComplaintsForFaculty();
    if (user.email) return listComplaintsForStudent(user.email);
    return [];
  }, [user, isFaculty]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return baseComplaints
      .filter((c) => (status === "All" ? true : c.status === status))
      .filter((c) =>
        q ? `${c.title} ${c.category}`.toLowerCase().includes(q) : true
      );
  }, [baseComplaints, query, status]);

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.h1}>My Complaints</h1>
          <p className={styles.sub}>
            {isFaculty
              ? "Filter complaints submitted to the grievance cell."
              : "Only your own complaints are visible here for privacy."}
          </p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title/category…"
        />
        <select
          className={styles.input}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <ComplaintTable complaints={filtered} />
    </div>
  );
}

