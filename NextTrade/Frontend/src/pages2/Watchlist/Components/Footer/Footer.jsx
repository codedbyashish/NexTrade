import { Link, useLocation } from "react-router-dom";
import { FOOTER_DISCLAIMER, WATCHLIST_FOOTER_LINKS } from "../../../../data/footerPagesData";
import styles from "./Footer.module.css";

function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();

  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <p className={styles.copy}>
          © {year} <span className={styles.brand}>NexTrade</span> Financial Inc. All rights reserved.
        </p>
        <nav className={styles.links} aria-label="Watchlist footer links">
          {WATCHLIST_FOOTER_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              state={{ from: location.pathname }}
              className={styles.link}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className={styles.disclaimer}>{FOOTER_DISCLAIMER}</p>
    </footer>
  );
}

export default Footer;