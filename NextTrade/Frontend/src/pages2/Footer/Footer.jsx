import { Link, useLocation } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  const location = useLocation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <span className={styles.dot}></span>
        <span>TERMINAL CONNECTED</span>

        <span className={styles.separator}>|</span>

        <Link
          to="/market-status"
          state={{ from: location.pathname }}
          className={styles.statusLink}
        >
          MARKET STATUS: <span className={styles.green}>OPEN</span>
        </Link>

        <span className={styles.separator}>|</span>

        <span>PING: 12MS</span>
      </div>

      <div className={styles.right}>
        <span>© {year} NEXTRADE FINANCIAL INC.</span>

        <span className={styles.separator}>|</span>

        <Link
          to="/pricing"
          state={{ from: location.pathname }}
          className={`${styles.statusLink} ${styles.green}`}
        >
          PREMIUM TERMINAL
        </Link>
      </div>
    </footer>
  );
}