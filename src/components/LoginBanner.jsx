import { useTranslation } from "react-i18next";

export default function LoginBanner() {
  const { t } = useTranslation();
  return (
    <div className="login-banner">
      <p>{t("store.loginPrompt")}</p>
      <button className="login-banner-btn">{t("store.loginButton")}</button>
    </div>
  );
}
