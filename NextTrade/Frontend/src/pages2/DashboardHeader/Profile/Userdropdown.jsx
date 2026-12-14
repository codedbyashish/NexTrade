import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, LogOut, ChevronDown, LayoutGrid } from "lucide-react";
import styles from "./UserDropdown.module.css";

function readStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object") {
      return {
        name: parsed.name || "Trader",
        planLabel: parsed.planLabel || "PRO MEMBER",
        initials: parsed.initials || "",
      };
    }
  } catch {
    // Ignore malformed localStorage data
  }

  return {
    name: "Guest User",
    planLabel: "FREE MEMBER",
    initials: "GU",
  };
}

export default function UserDropdown() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(readStoredUser);
  const ref = useRef(null);
  const navigate = useNavigate();

  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  useEffect(() => {
    const syncUser = () => setUser(readStoredUser());
    window.addEventListener("auth-change", syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("auth-change", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const goTo = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setOpen(false);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));

    navigate("/login");
  };

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        type="button"
        className={styles.chip}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div className={styles.avatar}>
          {user.initials || getInitials(user.name)}
        </div>

        <span className={styles.name}>{user.name}</span>

        <ChevronDown
          size={16}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
        />
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropHeader}>
            <div className={styles.dropAvatar}>
              {user.initials || getInitials(user.name)}
            </div>

            <div>
              <p className={styles.dropName}>{user.name}</p>
              <p className={styles.dropRole}>{user.planLabel}</p>
            </div>
          </div>

          <div className={styles.divider} />

          <button
            type="button"
            className={styles.item}
            onClick={() => goTo("/dashboard")}
          >
            <LayoutGrid size={15} />
            Dashboard
          </button>

          <button
            type="button"
            className={styles.item}
            onClick={() => goTo("/dashboard/profile")}
          >
            <User size={15} />
            Profile &amp; Settings
          </button>

          <div className={styles.divider} />

          <button
            type="button"
            className={`${styles.item} ${styles.itemDanger}`}
            onClick={handleLogout}
          >
            <LogOut size={15} />
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}