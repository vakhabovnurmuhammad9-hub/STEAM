import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getGame } from "../data/games.js";
import { gradientStyle, formatDate, formatNumber, heroImg, capsuleImg } from "../utils.js";

const MODE_ICON = { singleplayer: "🧑", multiplayer: "⚔️", coop: "🤝" };

export default function GameDetailPage({ gameId, owned, onBack, onToggleLibrary }) {
  const { t, i18n } = useTranslation();
  const game = getGame(gameId);
  const [activeShot, setActiveShot] = useState(0);

  if (!game) return null;

  const finalPrice = game.price * (1 - game.discount / 100);
  const shots = Array.from({ length: game.screenshots });
  // Rotate the gradient a bit per-thumbnail so the filmstrip doesn't look flat.
  const shotGradient = (i) => {
    const [c1, c2] = game.gradient;
    return gradientStyle([c1, c2], 60 + i * 35);
  };

  return (
    <div className="detail-page">
      <button className="detail-back" onClick={onBack}>
        ‹ {t("detail.backToStore")}
      </button>
      <h1 className="detail-title">{t(`games.${game.i18nKey}.title`)}</h1>
      <div className="detail-grid">
        <div>
          <div className="hero-media" style={shotGradient(activeShot)}>
            <img
              className="hero-media-img"
              key={activeShot}
              src={heroImg(game.appid)}
              alt={t(`games.${game.i18nKey}.title`)}
              style={{ objectPosition: `${20 + activeShot * 12}% center` }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="thumb-row">
            {shots.map((_, i) => (
              <div
                key={i}
                className={`thumb ${i === activeShot ? "active" : ""}`}
                style={shotGradient(i)}
                onClick={() => setActiveShot(i)}
                title={`${t("detail.screenshotsAndVideo")} ${i + 1}`}
              >
                <img
                  className="thumb-img"
                  src={capsuleImg(game.appid)}
                  alt=""
                  style={{ objectPosition: `${10 + i * 15}% center` }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>

          <div className="about-section">
            <h2>{t("detail.aboutTitle")}</h2>
            <p>{t(`games.${game.i18nKey}.description`)}</p>
          </div>
        </div>

        <div>
          <div className="side-panel">
            <p className="about-blurb">{t(`games.${game.i18nKey}.tagline`)}</p>
            <div className="meta-row">
              <b>{t("detail.recentReviews")}</b>
              <span className="review-line">
                {t(`reviewScore.${game.reviewScore}`)} ({formatNumber(game.reviewCount, i18n.language)})
              </span>
            </div>
            <div className="meta-row">
              <b>{t("detail.releaseDate")}</b>
              <span>{formatDate(game.releaseDate, i18n.language)}</span>
            </div>
            <div className="meta-row">
              <b>{t("detail.developer")}</b>
              <span>{game.developer}</span>
            </div>
            <div className="meta-row">
              <b>{t("detail.publisher")}</b>
              <span>{game.publisher}</span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 10 }}>
              {t("detail.popularTags")}
            </p>
            <div className="tag-cloud">
              {game.tags.map((tag) => (
                <span className="tag-pill" key={tag}>
                  {t(`tags.${tag}`)}
                </span>
              ))}
              <span className="tag-pill">{t(`genres.${game.genre}`)}</span>
            </div>
          </div>

          <div className="purchase-box">
            <div className="p-header">{t(`games.${game.i18nKey}.title`)}</div>
            <div className="p-price">
              {game.discount > 0 && !owned && (
                <>
                  <span className="discount-pct">-{game.discount}%</span>
                  <span className="strike">${game.price.toFixed(2)}</span>
                </>
              )}
              {!owned && <span className="final">${finalPrice.toFixed(2)}</span>}
            </div>
            <button
              className={`buy-btn ${owned ? "owned" : ""}`}
              onClick={() => onToggleLibrary(game.id)}
            >
              {owned ? "✓ " + t("detail.inLibrary") : t("detail.buyGame")}
            </button>
            <div className="feature-icons">
              {game.modes.map((m) => (
                <span key={m}>
                  {MODE_ICON[m]} {t(`detail.${m}`)}
                </span>
              ))}
              {game.achievements && <span>🏆 {t("detail.steamAchievements")}</span>}
              {game.tradingCards && <span>🎴 {t("detail.steamTradingCards")}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
