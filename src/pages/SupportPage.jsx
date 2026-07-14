import { useTranslation } from "react-i18next";
import { games } from "../data/games.js";

const productIds = ["sekiro", "palworld", "thelongdark", "forza"];

export default function SupportPage({ onOpen }) {
  const { t } = useTranslation();

  return (
    <div className="support-page">
      <h1>{t("support.title")}</h1>
      <a href="#" className="support-subtitle">
        {t("support.subtitle")}
      </a>

      <div className="support-login-box">
        <p>{t("support.loginPrompt")}</p>
        <div className="support-login-actions">
          <button className="support-login-btn">{t("support.loginButton")}</button>
          <button className="support-secondary-btn">{t("support.cantLogin")}</button>
        </div>
      </div>

      <h4 className="panel-label">{t("support.popularProducts")}</h4>
      <ul className="support-product-list">
        {productIds.map((id) => {
          const g = games.find((game) => game.id === id);
          if (!g) return null;
          return (
            <li key={id} onClick={() => onOpen && onOpen(id)}>
              <span
                className="support-product-icon"
                style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
              />
              <span className="support-product-name">{t(`games.${g.i18nKey}.title`)}</span>
              <span className="support-product-arrow">▸</span>
            </li>
          );
        })}
        <li className="support-summer-sale">
          <span className="support-product-icon sale-icon">★</span>
          <span className="support-product-name">{t("support.summerSale")}</span>
          <span className="support-product-arrow">▸</span>
        </li>
      </ul>
    </div>
  );
}
