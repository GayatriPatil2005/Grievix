import { Outlet, useNavigate } from "react-router-dom";
import { clearAuthUser, getAuthUser } from "../state/auth.js";
import { NavBar } from "./NavBar.jsx";
import styles from "./appLayout.module.css";

export function AppLayout() {
  const user = getAuthUser();
  const navigate = useNavigate();

  return (
    <div className={styles.shell}>
      <NavBar
        userName={user?.name ?? "User"}
        onLogout={() => {
          clearAuthUser();
          navigate("/login", { replace: true });
        }}
      />

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© {new Date().getFullYear()} Grievix</span>
          <span className={styles.dot}>•</span>
          <span>Digital Complaint Management System (College)</span>
        </div>
      </footer>
    </div>
  );
}

