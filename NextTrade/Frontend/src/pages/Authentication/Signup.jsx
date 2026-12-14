import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Zap, ArrowRight } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import styles from "./Signup.module.css";
import { API_BASE_URL } from "../../config/api";
import { normalizeMobile, validateSignupFields } from "../../utils/authValidation";

const INITIAL_FORM = {
  name: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
};

const Signup = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fieldRefs = useRef({});
  const redirectTimerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  if (localStorage.getItem("token")) {
    return <Navigate to="/dashboard" replace />;
  }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errorField === key) {
      setError("");
      setErrorField("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setErrorField("");
    setSuccessMessage("");

    const validationError = validateSignupFields({ ...form, agreed });
    if (validationError) {
      setError(validationError.message);
      setErrorField(validationError.field);
      fieldRefs.current[validationError.field]?.focus();
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          mobile: normalizeMobile(form.mobile),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      setSuccessMessage("Registration successful ✔ Redirecting to login...");
      setForm(INITIAL_FORM);
      setAgreed(false);

      redirectTimerRef.current = setTimeout(() => {
        navigate("/login", { replace: true });
      }, 900);
    } catch (err) {
      console.error(err);
      setError("Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <Link to="/" className={styles.brand} style={{ textDecoration: "none" }}>
            <span className={styles.brandName}>terminal</span>
            <span className={styles.brandTag}>NexTrade</span>
          </Link>

          <h2 className={styles.tagline}>Join the future of retail trading.</h2>

          <div className={styles.speedCard}>
            <div>
              <p className={styles.cardLabel}>EXECUTION SPEED</p>
              <p className={styles.speedValue}>0.01s</p>
            </div>
            <Zap className={styles.zapIcon} size={28} />
          </div>

          <p className={styles.footerText}>
            Institutional-grade infrastructure for modern traders.
          </p>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formWrapper}>
          <h1 id="signup-heading" className={styles.formTitle}>
            Create your terminal account
          </h1>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            aria-labelledby="signup-heading"
            noValidate
          >
            {/* NAME */}
            <div>
              <label htmlFor="signup-name" className={styles.srOnly}>
                Full Name
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.name = el;
                }}
                id="signup-name"
                name="name"
                type="text"
                autoComplete="name"
                enterKeyHint="next"
                required
                aria-invalid={errorField === "name"}
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Full Name"
                className={styles.input}
              />
            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="signup-email" className={styles.srOnly}>
                Email Address
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                id="signup-email"
                name="email"
                type="email"
                autoComplete="username"
                spellCheck={false}
                enterKeyHint="next"
                required
                aria-invalid={errorField === "email"}
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="Email"
                className={styles.input}
              />
            </div>

            {/* MOBILE */}
            <div>
              <label htmlFor="signup-mobile" className={styles.srOnly}>
                Mobile Number
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.mobile = el;
                }}
                id="signup-mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                required
                aria-invalid={errorField === "mobile"}
                value={form.mobile}
                onChange={(e) => updateField("mobile", e.target.value)}
                placeholder="Mobile Number"
                className={styles.input}
              />
            </div>

            {/* PASSWORD */}
            <div className={styles.passwordWrapper}>
              <label htmlFor="signup-password" className={styles.srOnly}>
                Password
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.password = el;
                }}
                id="signup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="next"
                minLength={6}
                required
                aria-invalid={errorField === "password"}
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                placeholder="Password (min 6 characters)"
                className={styles.input}
              />

              <button
                type="button"
                className={styles.eyeButton}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* CONFIRM */}
            <div className={styles.passwordWrapper}>
              <label htmlFor="signup-confirm-password" className={styles.srOnly}>
                Confirm Password
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.confirmPassword = el;
                }}
                id="signup-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="done"
                minLength={6}
                required
                aria-invalid={errorField === "confirmPassword"}
                value={form.confirmPassword}
                onChange={(e) => updateField("confirmPassword", e.target.value)}
                placeholder="Confirm Password"
                className={styles.input}
              />

              <button
                type="button"
                className={styles.eyeButton}
                aria-pressed={showConfirmPassword}
                aria-label={
                  showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                }
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* TERMS */}
            <div className={styles.termsRow}>
              <input
                ref={(el) => {
                  fieldRefs.current.agreed = el;
                }}
                id="signup-terms"
                type="checkbox"
                checked={agreed}
                aria-invalid={errorField === "agreed"}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (errorField === "agreed") {
                    setError("");
                    setErrorField("");
                  }
                }}
              />
              <label htmlFor="signup-terms" className={styles.termsLabel}>
                I agree to{" "}
                <Link to="/terms" className={styles.termsLink}>
                  Terms
                </Link>{" "}
                &amp;{" "}
                <Link to="/privacy" className={styles.termsLink}>
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* MESSAGES */}
            {error && (
              <p className={styles.errorMsg} role="alert" aria-live="polite">
                {error}
              </p>
            )}
            {successMessage && (
              <p className={styles.message1} role="status" aria-live="polite">
                {successMessage}
              </p>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className={styles.submitBtn}
            >
              {loading ? "Creating..." : "Create Account"}
              <ArrowRight size={18} />
            </button>

            {/* LOGIN LINK */}
            <p className={styles.loginText}>
              Already have account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
