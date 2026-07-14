import { useState } from "react";
import { useTranslation } from "react-i18next";
import { gradientStyle, heroImg, capsuleImg, formatNumber } from "../utils.js";

export default function FeaturedShowcase({ games, onOpen }) {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(0);
  const game = games[active];
  const finalPrice = game.price * (1 - game.discount / 100);

  const go = (dir) => {
    setActive((a) => (a + dir + games.length) % games.length);
  };

  return (
    <div className="featured-widget">
      <button className="featured-arrow left" onClick={() => go(-1)} aria-label="Prev">
        ‹
      </button>
      <div className="featured-main" style={gradientStyle(game.gradient)} onClick={() => onOpen(game.id)}>
        <img
          src={heroImg(game.appid)}
          alt={t(`games.${game.i18nKey}.title`)}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="featured-side">
        <div className="featured-title" onClick={() => onOpen(game.id)}>
          {t(`games.${game.i18nKey}.title`)}
        </div>
        <div className="review-line">
          {t(`reviewScore.${game.reviewScore}`)} ({formatNumber(game.reviewCount, i18n.language)})
        </div>
        <div className="featured-shots">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="featured-shot" key={i}>
              <img
                src={capsuleImg(game.appid)}
                alt=""
                style={{ objectPosition: `${15 + i * 20}% center` }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          ))}
        </div>
        <div className="featured-price">
          {game.discount > 0 ? (
            <>
              <span className="discount-pct">-{game.discount}%</span>
              <span className="strike">${game.price.toFixed(2)}</span>
              <span className="final">${finalPrice.toFixed(2)}</span>
            </>
          ) : (
            <span className="final no-discount">${game.price.toFixed(2)}</span>
          )}
        </div>
      </div>
      <button className="featured-arrow right" onClick={() => go(1)} aria-label="Next">
        ›
      </button>
      <div className="featured-dots">
        {games.map((g, i) => (
          <button
            key={g.id}
            className={i === active ? "active" : ""}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
