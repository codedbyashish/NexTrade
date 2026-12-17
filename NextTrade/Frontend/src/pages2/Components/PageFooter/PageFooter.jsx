import { Link, useLocation } from "react-router-dom";
import { FOOTER_DISCLAIMER, TERMINAL_FOOTER_COLUMNS } from "../../../data/footerPagesData";
import styles from "./PageFooter.module.css";

function PageFooter() {
  const year = new Date().getFullYear();
  const location = useLocation();

  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.brandCol}>
          <Link to="/dashboard" className={styles.brandLink}>
            <h3 className={styles.brandName}>NexTrade</h3>
          </Link>
          <p className={styles.tagline}>
            The next generation trading terminal for institutional and
            retail investors. Experience unparalleled speed and precision.
          </p>
        </div>

        {TERMINAL_FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} className={styles.linkCol} aria-label={`${col.title} links`}>
            <h4 className={styles.colHeading}>{col.title.toUpperCase()}</h4>
            <ul className={styles.linkList}>
              {col.items.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    state={{ from: location.pathname }}
                    className={styles.link}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className={styles.bottomRow}>
        <span className={styles.copyright}>
          © {year} NexTrade. All rights reserved.
        </span>
        <p className={styles.disclaimer}>{FOOTER_DISCLAIMER}</p>
      </div>
    </footer>
  );
}

export default PageFooter;
