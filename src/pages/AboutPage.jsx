import { useTranslation } from "react-i18next";
import { SteamLogo } from "../components/Header.jsx";

export default function AboutPage({ setRoute }) {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-text">
          <div className="about-logo">
            <SteamLogo />
            <span>STEAM</span>
          </div>
          <p className="about-tagline">{t("about.tagline")}</p>
          <div className="about-stats">
            <div className="about-stat">
              <span className="stat-dot online" />
              <div>
                <div className="stat-label">{t("about.online")}</div>
                <div className="stat-value">35,385,286</div>
              </div>
            </div>
            <div className="about-stat">
              <span className="stat-dot ingame" />
              <div>
                <div className="stat-label">{t("about.inGame")}</div>
                <div className="stat-value">10,780,412</div>
              </div>
            </div>
          </div>
          <button className="about-download-btn" onClick={() => setRoute && setRoute({ name: "store" })}>
            {t("about.download")} <span className="win-icon">⊞</span>
          </button>
          <p className="about-platforms-label">{t("about.alsoAvailable")}</p>
          <div className="about-platform-icons">
            <span title="macOS">macOS</span>
            <span title="Steam Deck">🎮 Deck</span>
            <span title="Chrome">🌐 Chrome</span>
          </div>
        </div>
        <div className="about-hero-art" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-window-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="mock-window-body">
              <div className="mock-sidebar" />
              <div className="mock-content">
                <div className="mock-play-btn">▶</div>
                <div className="mock-line" />
                <div className="mock-line short" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
