import { useTranslation } from "react-i18next";
import { gradientStyle, capsuleImg } from "../utils.js";

export default function GameCard({ game, owned, onOpen, onToggleLibrary }) {
  const { t, i18n } = useTranslation();
  const finalPrice = game.price * (1 - game.discount / 100);

  return (
    <div className="capsule-card" onClick={() => onOpen(game.id)}>
      <div className="capsule-art" style={gradientStyle(game.gradient)}>
        <img
          className="capsule-art-img"
          src={capsuleImg(game.appid)}
          alt={t(`games.${game.i18nKey}.title`)}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        {game.discount > 0 && (
          <span className="capsule-discount-flag">
            -{game.discount}% {t("store.off")}
          </span>
        )}
      </div>
      <div className="capsule-body">
        <span className="capsule-name">{t(`games.${game.i18nKey}.title`)}</span>
        <span className="capsule-genre">{t(`genres.${game.genre}`)}</span>
        <div className="capsule-tags">
          {game.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{t(`tags.${tag}`)}</span>
          ))}
        </div>
        <div className="capsule-footer">
          <div className="capsule-price">
            {game.discount > 0 ? (
              <>
                <span className="strike">${game.price.toFixed(2)}</span>
                <span className="discount-pct">-{game.discount}%</span>
                <span className="final">${finalPrice.toFixed(2)}</span>
              </>
            ) : (
              <span className="final no-discount">${game.price.toFixed(2)}</span>
            )}
          </div>
          <button
            className={`capsule-lib-btn ${owned ? "owned" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleLibrary(game.id);
            }}
          >
            {owned ? "✓ " + t("card.inLibrary") : "+ " + t("card.addToLibrary")}
          </button>
        </div>
      </div>
    </div>
  );
}
