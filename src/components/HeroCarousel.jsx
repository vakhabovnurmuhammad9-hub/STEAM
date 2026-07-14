import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { gradientStyle, heroImg } from "../utils.js";

export default function HeroCarousel({ slides, onOpen }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [slides.length]);

  const go = (dir) => setActive((a) => (a + dir + slides.length) % slides.length);

  return (
    <div className="hero">
      <button className="hero-arrow left" onClick={() => go(-1)} aria-label="Prev">
        ‹
      </button>
      {slides.map((game, i) => (
        <div key={game.id} className={`hero-slide ${i === active ? "active" : ""}`}>
          <div className="hero-bg" style={gradientStyle(game.gradient, 120)}>
            <img
              className="hero-bg-img"
              src={heroImg(game.appid)}
              alt=""
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="hero-scrim" />
          <div className="hero-content">
            <span className={`hero-badge ${game.isHero ? "" : "live"}`}>
              {game.isHero ? (
                <>
                  <span className="dot" /> {t("hero.versionBadge")}
                </>
              ) : (
                <>
                  <span className="dot" /> {t("hero.liveBadge")}
                </>
              )}
            </span>
            <h1 className="hero-title">{t(`games.${game.i18nKey}.title`)}</h1>
            <p className="hero-tagline">{t(`games.${game.i18nKey}.tagline`)}</p>
            <button className="hero-cta" onClick={() => onOpen(game.id)}>
              {t("hero.cta")}
            </button>
          </div>
        </div>
      ))}
      <button className="hero-arrow right" onClick={() => go(1)} aria-label="Next">
        ›
      </button>
      <div className="hero-dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={i === active ? "active" : ""}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
