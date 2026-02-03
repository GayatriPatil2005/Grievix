import { useNavigate } from "react-router-dom";
import { clearAuthUser, getAuthUser } from "../state/auth.js";
import styles from "./page.module.css";

export function ProfilePage() {
  const user = getAuthUser();
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>Profile</h1>
      <p className={styles.sub}>Your login details (frontend-only demo).</p>

      <div className={styles.card}>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Name</div>
          <div className={styles.cardValue}>{user?.name ?? "-"}</div>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Email</div>
          <div className={styles.cardValue}>{user?.email ?? "-"}</div>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Role</div>
          <div className={styles.cardValue}>{user?.role ?? "-"}</div>
        </div>

        <div className={styles.divider} />
        <div className={styles.formActions}>
          <button
            className={styles.secondaryButton}
            type="button"
            onClick={() => navigate("/")}
          >
            Back to dashboard
          </button>
          <button
            className={styles.primaryButton}
            type="button"
            onClick={() => {
              clearAuthUser();
              navigate("/login", { replace: true });
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

