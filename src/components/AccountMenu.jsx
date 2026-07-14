import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function AccountMenu({ username, onLogout, onOpenLibrary }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="account-picker" ref={ref}>
      <button
        className="account-btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="account-avatar">{username.charAt(0).toUpperCase()}</span>
        {username} ▾
      </button>
      {open && (
        <div className="account-menu" role="menu">
          <button role="menuitem" onClick={() => { setOpen(false); onOpenLibrary(); }}>
            {t("auth.viewProfile")}
          </button>
          <div className="account-menu-detail">
            {t("auth.accountDetails")}: <span>{username}</span>
          </div>
          <button role="menuitem" onClick={() => setOpen(false)}>
            {t("auth.storePreferences")}
          </button>
          <div className="account-menu-sep" />
          <button
            role="menuitem"
            className="account-menu-logout"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
          >
            {t("auth.logout")}
          </button>
        </div>
      )}
    </div>
  );
}
