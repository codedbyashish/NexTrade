import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";
import { validateLoginFields } from "../../utils/authValidation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Lock as LockIcon,
  Users,
} from "lucide-react";

import logo from "./Image/logo.png";
import styles from "./Login.module.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(() =>
    Boolean(localStorage.getItem("rememberedEmail"))
  );

  const [email, setEmail] = useState(
    () => localStorage.getItem("rememberedEmail") || ""
  );
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fieldRefs = useRef({});
  const redirectTimerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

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

  const redirectTo = location.state?.from || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setErrorField("");
    setMessage("");

    const validationError = validateLoginFields({ email, password });
    if (validationError) {
      setError(validationError.message);
      setErrorField(validationError.field);
      fieldRefs.current[validationError.field]?.focus();
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      if (remember) {
        localStorage.setItem("rememberedEmail", normalizedEmail);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      localStorage.setItem("token", data.token);

      const safeUser = {
        _id: data.user?._id || "",
        name: data.user?.name || "",
        email: data.user?.email || normalizedEmail,
        mobile: data.user?.mobile || "Not set",
        createdAt: data.user?.createdAt || "",
        planLabel: "PRO MEMBER",
      };

      localStorage.setItem("user", JSON.stringify(safeUser));
      window.dispatchEvent(new Event("auth-change"));

      setMessage("Login successful ✔");

      redirectTimerRef.current = setTimeout(() => {
        navigate(redirectTo, { replace: true });
      }, 300);
    } catch {
      setError("Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  const trustList = [
    { id: 1, icon: <ShieldCheck size={16} />, words: "SEBI Registered" },
    { id: 2, icon: <LockIcon size={16} />, words: "Bank-grade Security" },
    { id: 3, icon: <Users size={16} />, words: "500k+ Active Traders" },
  ];

  return (
    <div className={styles.page}>
      {/* LEFT PANEL */}
      <div className={styles.leftPanel}>
        <Link to="/" className={styles.brand} style={{ textDecoration: "none" }}>
          <img src={logo} alt="NexTrade logo" className={styles.logo} />
          <span className={styles.brandName}>NexTrade</span>
        </Link>

        <div className={styles.leftContent}>
          <h1 className={styles.headline}>
            Smart trading <br /> starts here
          </h1>

          <p className={styles.subtext}>
            Access institutional-grade tools and real-time market insights.
          </p>

          <ul className={styles.trustList}>
            {trustList.map((item) => (
              <li key={item.id} className={styles.trustItem}>
                <span className={styles.trustIcon}>{item.icon}</span>
                {item.words}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className={styles.rightPanel}>
        <div className={styles.formWrap}>
          <h2 id="login-heading" className={styles.welcome}>
            Welcome Back
          </h2>
          <p className={styles.welcomeSub}>Log in to manage your portfolio</p>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            aria-labelledby="login-heading"
            noValidate
          >
            {error && (
              <p style={{ color: "#ef4444", fontSize: "0.85rem", fontWeight: 600 }} role="alert" aria-live="polite">
                {error}
              </p>
            )}
            {message && (
              <p style={{ color: "var(--brand-green)", fontSize: "0.85rem", fontWeight: 600 }} role="status" aria-live="polite">
                {message}
              </p>
            )}

            {/* EMAIL */}
            <div className={styles.field}>
              <label htmlFor="login-email" className={styles.label}>
                Email Address
              </label>

              <div className={styles.inputWrap}>
                <Mail size={16} className={styles.inputIcon} aria-hidden="true" />

                <input
                  ref={(el) => {
                    fieldRefs.current.email = el;
                  }}
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  aria-invalid={errorField === "email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorField === "email") {
                      setError("");
                      setErrorField("");
                    }
                  }}
                  className={styles.input}
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className={styles.field}>
              <label htmlFor="login-password" className={styles.label}>
                Password
              </label>

              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} aria-hidden="true" />

                <input
                  ref={(el) => {
                    fieldRefs.current.password = el;
                  }}
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  enterKeyHint="done"
                  minLength={6}
                  required
                  aria-invalid={errorField === "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorField === "password") {
                      setError("");
                      setErrorField("");
                    }
                  }}
                  className={styles.input}
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  className={styles.eyeBtn}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* REMEMBER */}
            <label htmlFor="login-remember" className={styles.rememberRow}>
              <input
                id="login-remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className={styles.checkbox}
              />
              Remember me
            </label>

            {/* BUTTON */}
            <button
              type="submit"
              className={styles.loginBtn}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
              <ArrowRight size={16} />
            </button>

            <p className={styles.signupText}>
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;