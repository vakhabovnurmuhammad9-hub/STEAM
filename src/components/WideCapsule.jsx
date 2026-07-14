import { useTranslation } from "react-i18next";
import { gradientStyle, capsuleImg } from "../utils.js";

export default function WideCapsule({ game, onOpen }) {
  const { t } = useTranslation();
  const finalPrice = game.price * (1 - game.discount / 100);

  return (
    <div className="wide-capsule" onClick={() => onOpen(game.id)}>
      <div className="wide-capsule-art" style={gradientStyle(game.gradient)}>
        <img
          src={capsuleImg(game.appid)}
          alt={t(`games.${game.i18nKey}.title`)}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="wide-capsule-info">
        <span className="wide-capsule-title">{t(`games.${game.i18nKey}.title`)}</span>
        {game.discount > 0 ? (
          <div className="wide-capsule-price">
            <span className="discount-pct">-{game.discount}%</span>
            <span className="strike">${game.price.toFixed(2)}</span>
            <span className="final">${finalPrice.toFixed(2)}</span>
          </div>
        ) : (
          <div className="wide-capsule-price">
            <span className="final no-discount">${game.price.toFixed(2)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
