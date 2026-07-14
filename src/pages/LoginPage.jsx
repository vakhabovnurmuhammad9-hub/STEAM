import { useState } from "react";
import { useTranslation } from "react-i18next";

const VALID_USER = "Nurik";
const VALID_PASS = "2012";

export default function LoginPage({ onLoginSuccess, onCancel }) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      name.trim().toLowerCase() === VALID_USER.toLowerCase() &&
      password === VALID_PASS
    ) {
      setError(false);
      onLoginSuccess(name.trim());
    } else {
      setError(true);
    }
  };

  return (
    <div className="login-page">
      <div className="login-page-bg" />
      <div className="login-card">
        <h1 className="login-title">{t("auth.title")}</h1>
        <div className="login-card-body">
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-field-label">
              {t("auth.accountNameLabel")}
            </label>
            <input
              className="login-input"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
            />

            <label className="login-field-label">
              {t("auth.passwordLabel")}
            </label>
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
            />

            {error && <div className="login-error">{t("auth.error")}</div>}

            <label className="login-remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              {t("auth.rememberMe")}
            </label>

            <button type="submit" className="login-submit-btn">
              {t("auth.signIn")}
            </button>

            <button
              type="button"
              className="login-cancel-link"
              onClick={onCancel}
            >
              {t("auth.cantSignIn")}
            </button>
          </form>

          <div className="login-divider" />

          <div className="login-qr-block">
            <div className="login-qr-label">{t("auth.orQr")}</div>
            <div className="login-qr-box" aria-hidden="true">
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" fill="#fff" />
                <rect x="8" y="8" width="22" height="22" fill="#111" />
                <rect x="14" y="14" width="10" height="10" fill="#fff" />
                <rect x="70" y="8" width="22" height="22" fill="#111" />
                <rect x="76" y="14" width="10" height="10" fill="#fff" />
                <rect x="8" y="70" width="22" height="22" fill="#111" />
                <rect x="14" y="76" width="10" height="10" fill="#fff" />
                <rect x="40" y="8" width="6" height="6" fill="#111" />
                <rect x="52" y="8" width="6" height="6" fill="#111" />
                <rect x="40" y="20" width="6" height="6" fill="#111" />
                <rect x="60" y="40" width="6" height="6" fill="#111" />
                <rect x="40" y="40" width="6" height="6" fill="#111" />
                <rect x="48" y="48" width="10" height="10" fill="#111" />
                <rect x="70" y="40" width="6" height="6" fill="#111" />
                <rect x="40" y="60" width="6" height="6" fill="#111" />
                <rect x="52" y="64" width="6" height="6" fill="#111" />
                <rect x="64" y="70" width="6" height="6" fill="#111" />
                <rect x="76" y="60" width="6" height="6" fill="#111" />
                <rect x="86" y="46" width="6" height="6" fill="#111" />
                <rect x="34" y="34" width="6" height="6" fill="#111" />
                <rect x="60" y="60" width="16" height="6" fill="#111" />
                <rect x="70" y="82" width="16" height="6" fill="#111" />
                <rect x="40" y="82" width="6" height="6" fill="#111" />
              </svg>
            </div>
            <div className="login-qr-hint">
              {t("auth.qrHint1")}
              <br />
              {t("auth.qrHint2")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
