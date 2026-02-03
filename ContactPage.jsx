import styles from "./page.module.css";

export function ContactPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>Contact Us</h1>
      <p className={styles.sub}>
        For urgent issues, contact the grievance cell. For general complaints,
        please use “New Complaint”.
      </p>

      <div className={styles.card}>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Grievance Cell Email</div>
          <div className={styles.cardValue}>grievance@yourcollege.edu</div>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Phone</div>
          <div className={styles.cardValue}>+91 00000 00000</div>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Office Hours</div>
          <div className={styles.cardValue}>
            Mon–Fri, 10:00 AM – 4:00 PM
          </div>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.cardLabel}>Location</div>
          <div className={styles.cardValue}>Admin Block, Room 12</div>
        </div>
      </div>
    </div>
  );
}

