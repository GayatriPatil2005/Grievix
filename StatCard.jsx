import styles from "./statCard.module.css";

export function StatCard({ label, value, tone = "neutral" }) {
  return (
    <div className={styles.card} data-tone={tone}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
    </div>
  );
}

