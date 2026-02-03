import { Link } from "react-router-dom";
import {
  listComplaintsForFaculty,
  listComplaintsForStudent
} from "../state/complaints.js";
import { getAuthUser } from "../state/auth.js";
import { StatCard } from "../ui/StatCard.jsx";
import { ComplaintTable } from "../ui/ComplaintTable.jsx";
import styles from "./page.module.css";

export function HomePage() {
  const user = getAuthUser();

  const complaints =
    user && (user.role === "faculty" || user.role === "admin")
      ? listComplaintsForFaculty()
      : user && user.email
      ? listComplaintsForStudent(user.email)
      : [];

  const submitted = complaints.filter((c) => c.status === "Submitted").length;
  const inReview = complaints.filter((c) => c.status === "In Review").length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;

  const isFaculty = user && (user.role === "faculty" || user.role === "admin");

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.h1}>
            {isFaculty ? "Faculty Dashboard" : "Student Dashboard"}
          </h1>
          <p className={styles.sub}>
            {isFaculty
              ? "Review and track all submitted complaints across the college."
              : "Submit grievances and review responses from the grievance cell."}
          </p>
        </div>
        <div className={styles.headerActions}>
          <Link to="/complaints/new" className={styles.primaryLink}>
            + Create Complaint
          </Link>
          {isFaculty ? (
            <Link to="/complaints" className={styles.secondaryLink}>
              View all complaints
            </Link>
          ) : null}
        </div>
      </div>

      <div className={styles.grid}>
        <StatCard label="Total complaints" value={complaints.length} />
        <StatCard label="Submitted" value={submitted} tone="info" />
        <StatCard label="In Review" value={inReview} tone="warn" />
        <StatCard label="Resolved" value={resolved} tone="success" />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitleRow}>
          <h2 className={styles.h2}>Recent complaints</h2>
          <Link to="/complaints" className={styles.inlineLink}>
            Go to complaints →
          </Link>
        </div>
        <ComplaintTable complaints={complaints.slice(0, 6)} />
      </div>
    </div>
  );
}

