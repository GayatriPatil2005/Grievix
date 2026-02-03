import { Link } from "react-router-dom";
import styles from "./page.module.css";

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>404</h1>
      <p className={styles.sub}>This page doesn’t exist.</p>
      <Link className={styles.primaryLink} to="/">
        Go to dashboard
      </Link>
    </div>
  );
}

