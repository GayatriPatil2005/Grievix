import { Link } from "react-router-dom";
import styles from "./page.module.css";

export function MorePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>More</h1>
      <p className={styles.sub}>
        Extra pages you can extend later (policies, FAQs, admin panel, etc.).
      </p>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <h3 className={styles.h3}>My Complaints</h3>
          <p className={styles.p}>
            View all complaints you submitted and track status updates.
          </p>
          <Link to="/complaints" className={styles.inlineLink}>
            Open →
          </Link>
        </div>
        <div className={styles.card}>
          <h3 className={styles.h3}>Profile</h3>
          <p className={styles.p}>
            View your user info (role, email) and logout.
          </p>
          <Link to="/profile" className={styles.inlineLink}>
            Open →
          </Link>
        </div>
        <div className={styles.card}>
          <h3 className={styles.h3}>FAQs (placeholder)</h3>
          <p className={styles.p}>Add answers for common grievance questions.</p>
          <span className={styles.muted}>Coming soon</span>
        </div>
        <div className={styles.card}>
          <h3 className={styles.h3}>Policies (placeholder)</h3>
          <p className={styles.p}>
            Add grievance policy, anonymity rules, and escalation.
          </p>
          <span className={styles.muted}>Coming soon</span>
        </div>
      </div>
    </div>
  );
}

