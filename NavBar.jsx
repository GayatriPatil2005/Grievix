import { Link, NavLink, useNavigate } from "react-router-dom";
import styles from "./navBar.module.css";

// NOTE: Place your logo file at: public/grievix-logo.png
// so it is available at /grievix-logo.png in the browser.

export function NavBar({ userName, onLogout }) {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Grievix home">
          <div className={styles.logoWrap}>
            <img
              src="/grievix-logo.png"
              alt="Grievix logo"
              className={styles.logoImg}
            />
          </div>
          <div className={styles.brandText}>
            <div className={styles.brandName}>Grievix</div>
            <div className={styles.brandTag}>College Complaints</div>
          </div>
        </Link>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/more"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            More
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.primary}
            onClick={() => navigate("/complaints/new")}
            type="button"
          >
            + New Complaint
          </button>
          <div className={styles.userPill} title={userName}>
            {userName}
          </div>
          <button className={styles.ghost} onClick={onLogout} type="button">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

