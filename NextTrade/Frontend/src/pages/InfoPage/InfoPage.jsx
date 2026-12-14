import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { FOOTER_PAGES } from "../../data/footerPagesData";
import styles from "./InfoPage.module.css";

function InfoPage({ pageKey: propPageKey }) {
  const { slug } = useParams();
  const location = useLocation();
  const resolvedKey = propPageKey || (slug ? `products/${slug}` : "");
  const page = FOOTER_PAGES[resolvedKey];

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submittedKey, setSubmittedKey] = useState(null);
  const submitted = submittedKey === resolvedKey;

  useEffect(() => {
    document.title = page ? `${page.title} | NexTrade` : "Page Not Found | NexTrade";
  }, [page]);

  const fromPath = location.state?.from;
  const cameFromDashboard = typeof fromPath === "string" && fromPath.startsWith("/dashboard");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmittedKey(resolvedKey);
    setFormData({ name: "", email: "", message: "" });
  };

  if (!page) {
    return (
      <>
        <Header />
        <main className={styles.page}>
          <div className={styles.container}>
            <div className={styles.heroCard}>
              <span className={styles.categoryBadge}>404</span>
              <h1 className={styles.title}>Page not found</h1>
              <p className={styles.subtitle}>
                The page you requested could not be found. Return to the home page or jump back into your trading terminal.
              </p>
              <div className={styles.ctaRow}>
                <Link to="/" className={styles.primaryBtn}>
                  Back to Home <ArrowRight size={16} />
                </Link>
                <Link to="/dashboard" className={styles.secondaryBtn}>
                  Open Dashboard
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.container}>
          <nav aria-label="Breadcrumb" className={styles.topNav}>
            {cameFromDashboard ? (
              <Link to={fromPath} className={styles.backLink}>
                <ArrowLeft size={16} />
                Back to Terminal
              </Link>
            ) : (
              <Link to="/" className={styles.backLink}>
                <ArrowLeft size={16} />
                Back to Home
              </Link>
            )}
          </nav>

          <section className={styles.heroCard}>
            <span className={styles.categoryBadge}>{page.category}</span>
            <h1 className={styles.title}>{page.title}</h1>
            <p className={styles.subtitle}>{page.subtitle}</p>

            {page.highlights?.length > 0 && (
              <div className={styles.highlightsGrid}>
                {page.highlights.map((item) => (
                  <div key={item.label} className={styles.highlightBox}>
                    <span className={styles.highlightLabel}>{item.label}</span>
                    <strong className={styles.highlightValue}>{item.value}</strong>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.ctaRow}>
              {page.primaryCta && (
                <Link to={page.primaryCta.to} className={styles.primaryBtn}>
                  {page.primaryCta.label} <ArrowRight size={16} />
                </Link>
              )}
              {page.secondaryCta && (
                <Link to={page.secondaryCta.to} className={styles.secondaryBtn}>
                  {page.secondaryCta.label}
                </Link>
              )}
            </div>
          </section>

          <div className={styles.sectionsStack}>
            {page.sections?.map((section) => (
              <section key={section.heading} className={styles.contentCard}>
                <h2 className={styles.sectionHeading}>{section.heading}</h2>

                {section.paragraphs?.map((text, idx) => (
                  <p key={idx} className={styles.paragraph}>
                    {text}
                  </p>
                ))}

                {section.bullets && (
                  <ul className={styles.bulletList}>
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className={styles.bulletItem}>
                        <CheckCircle2 size={18} className={styles.bulletIcon} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {page.hasContactForm && (
              <section className={styles.contentCard}>
                <h2 className={styles.sectionHeading}>Send us a message</h2>

                {submitted ? (
                  <div className={styles.successBox} role="status" aria-live="polite">
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <span>
                      Thank you for reaching out. Our support team has received your message and will reply shortly.
                    </span>
                  </div>
                ) : (
                  <form className={styles.contactForm} onSubmit={handleSubmit}>
                    <div className={styles.formField}>
                      <label htmlFor="contact-name" className={styles.formLabel}>
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className={styles.formInput}
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      />
                    </div>

                    <div className={styles.formField}>
                      <label htmlFor="contact-email" className={styles.formLabel}>
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className={styles.formInput}
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>

                    <div className={styles.formField}>
                      <label htmlFor="contact-message" className={styles.formLabel}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        className={styles.formTextarea}
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      />
                    </div>

                    <button type="submit" className={styles.primaryBtn}>
                      Send Message <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default InfoPage;
