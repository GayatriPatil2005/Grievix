import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getAuthUser } from "../state/auth.js";
import { getComplaint, updateComplaintStatus } from "../state/complaints.js";
import styles from "./page.module.css";

const statuses = ["Submitted", "In Review", "Resolved", "Rejected"];

function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

export function ComplaintDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getAuthUser();

  const complaint = id ? getComplaint(id) : null;

  const [nextStatus, setNextStatus] = useState(
    (complaint && complaint.status) || "Submitted"
  );
  const [remarks, setRemarks] = useState(complaint && complaint.remarks ? complaint.remarks : "");

  const canModerate = useMemo(
    () => user && (user.role === "admin" || user.role === "faculty"),
    [user]
  );

  const isStudent = user && user.role === "student";
  const isOwner =
    complaint &&
    (!complaint.createdBy ||
      (user && user.email && complaint.createdBy === user.email));

  if (!complaint || (isStudent && !isOwner)) {
    return (
      <div className={styles.page}>
        <h1 className={styles.h1}>Complaint not found</h1>
        <p className={styles.sub}>
          The complaint ID is invalid, private, or you do not have access.
        </p>
        <Link to="/complaints" className={styles.inlineLink}>
          Back to complaints →
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.h1}>{complaint.title}</h1>
          <p className={styles.sub}>
            <span className={styles.kv}>ID: {complaint.id}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.kv}>
              Created: {formatDate(complaint.createdAt)}
            </span>
          </p>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.secondaryLink}
            onClick={() => navigate(-1)}
            type="button"
          >
            ← Back
          </button>
        </div>
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <h2 className={styles.h2}>Details</h2>
          <div className={styles.kvGrid}>
            <div>
              <div className={styles.cardLabel}>Category</div>
              <div className={styles.cardValue}>{complaint.category}</div>
            </div>
            <div>
              <div className={styles.cardLabel}>Priority</div>
              <div className={styles.cardValue}>{complaint.priority}</div>
            </div>
            <div>
              <div className={styles.cardLabel}>Anonymous</div>
              <div className={styles.cardValue}>
                {complaint.isAnonymous ? "Yes" : "No"}
              </div>
            </div>
            <div>
              <div className={styles.cardLabel}>Status</div>
              <div className={styles.cardValue}>
                <span
                  className={styles.statusPill}
                  data-status={complaint.status}
                >
                  {complaint.status}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.divider} />
          <div className={styles.p}>{complaint.description}</div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.h2}>Actions</h2>
          {!canModerate ? (
            <p className={styles.p}>
              Only faculty/admin can update status in this demo. Login as{" "}
              <b>Faculty</b> or <b>Admin</b>.
            </p>
          ) : (
            <>
              <label className={styles.label}>
                Update status
                <select
                  className={styles.input}
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.label}>
                Remarks (optional)
                <textarea
                  className={styles.textarea}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={5}
                  placeholder="Internal note / resolution details"
                />
              </label>

              <div className={styles.formActions}>
                <button
                  className={styles.primaryButton}
                  type="button"
                  onClick={() => {
                    updateComplaintStatus(
                      complaint.id,
                      nextStatus,
                      remarks.trim() ? remarks.trim() : undefined
                    );
                    navigate(0);
                  }}
                >
                  Save
                </button>
              </div>
            </>
          )}

          <div className={styles.divider} />
          <div className={styles.p}>
            <b>Current remarks:</b>{" "}
            {complaint.remarks ? (
              complaint.remarks
            ) : (
              <span className={styles.muted}>None</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

