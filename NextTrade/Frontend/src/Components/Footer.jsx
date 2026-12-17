import { Link } from "react-router-dom";
import { FOOTER_DISCLAIMER, LANDING_FOOTER_COLUMNS } from "../data/footerPagesData";
import styles from "./Footer.module.css";

function LinkColumn({ title, items }) {
  return (
    <nav className={styles.linkColumn} aria-label={`${title} links`}>
      <h3 className={styles.columnTitle}>{title}</h3>

      <ul className={styles.linkList}>
        {items.map((item) => (
          <li key={item.label} className={styles.linkItem}>
            <Link to={item.to} className={styles.link}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topGrid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logoLink}>
              <h2 className={styles.logo}>NexTrade</h2>
            </Link>

            <p className={styles.tagline}>
              Building the future of retail trading in India.
            </p>

            <div className={styles.socialRow}>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="NexTrade on X"
              >
                𝕏
              </a>
              <Link
                to="/contact"
                className={styles.socialIcon}
                aria-label="Contact NexTrade support"
              >
                ✉
              </Link>
              <Link
                to="/market-status"
                className={styles.socialIcon}
                aria-label="Live Market Status"
              >
                🌐
              </Link>
            </div>
          </div>

          {LANDING_FOOTER_COLUMNS.map((col) => (
            <LinkColumn key={col.title} title={col.title} items={col.items} />
          ))}
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} NexTrade. All rights reserved.
          </p>

          <div className={styles.bottomIcons}>
            <Link
              to="/help"
              className={styles.bottomIconBtn}
              aria-label="NexTrade Help Center"
            >
              ▶
            </Link>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.bottomIconBtn}
              aria-label="NexTrade on LinkedIn"
            >
              in
            </a>
          </div>
        </div>

        <p className={styles.disclaimer}>{FOOTER_DISCLAIMER}</p>
      </div>
    </footer>
  );
}

export default Footer;