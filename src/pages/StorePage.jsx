import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import HeroCarousel from "../components/HeroCarousel.jsx";
import GameCard from "../components/GameCard.jsx";
import FeaturedShowcase from "../components/FeaturedShowcase.jsx";
import LoginBanner from "../components/LoginBanner.jsx";
import CuratorRow from "../components/CuratorRow.jsx";
import TabbedShowcase from "../components/TabbedShowcase.jsx";
import CategoryCarousel from "../components/CategoryCarousel.jsx";
import WideCapsule from "../components/WideCapsule.jsx";
import { games, getByTag } from "../data/games.js";

export default function StorePage({ query, ownedIds, onOpen, onToggleLibrary }) {
  const { t } = useTranslation();

  const filtered = useMemo(() => {
    if (!query.trim()) return games;
    const q = query.trim().toLowerCase();
    return games.filter((g) =>
      t(`games.${g.i18nKey}.title`).toLowerCase().includes(q)
    );
  }, [query, t]);

  const heroSlides = games.slice(0, 4);
  const discounted = games.filter((g) => g.discount > 0);
  const cheapest = [...games].sort((a, b) => a.price - b.price).slice(0, 5);

  if (query.trim()) {
    return (
      <div className="store-layout">
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">
              "{query}" — {filtered.length}
            </h2>
          </div>
          <div className="game-grid">
            {filtered.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                owned={ownedIds.has(g.id)}
                onOpen={onOpen}
                onToggleLibrary={onToggleLibrary}
              />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <>
      <HeroCarousel slides={heroSlides} onOpen={onOpen} />

      <div className="store-layout">
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">{t("store.popularRecommended")}</h2>
          </div>
          <FeaturedShowcase games={games.slice(0, 5)} onOpen={onOpen} />
        </section>

        <LoginBanner />

        <section className="section curator-section" style={{ animationDelay: "80ms" }}>
          <CuratorRow tag="storyRich" games={getByTag("storyRich", 4)} onOpen={onOpen} />
          <CuratorRow tag="openWorld" games={getByTag("openWorld", 4)} onOpen={onOpen} />
        </section>

        <section className="section" style={{ animationDelay: "120ms" }}>
          <TabbedShowcase onOpen={onOpen} />
        </section>

        <section className="section" style={{ animationDelay: "160ms" }}>
          <div className="section-head">
            <h2 className="section-title">{t("store.categoriesTitle")}</h2>
          </div>
          <CategoryCarousel />
        </section>

        <section className="section" style={{ animationDelay: "200ms" }}>
          <div className="section-head">
            <h2 className="section-title">{t("store.underTen")}</h2>
            <span className="section-more">{t("store.more")} {t("store.underFive")}</span>
          </div>
          <div className="wide-grid">
            {cheapest.map((g) => (
              <WideCapsule key={g.id} game={g} onOpen={onOpen} />
            ))}
          </div>
        </section>

        <section className="section" style={{ animationDelay: "240ms" }}>
          <div className="section-head">
            <h2 className="section-title">{t("store.newAndTrending")}</h2>
            <span className="section-more">{t("store.seeMore")} ›</span>
          </div>
          <div className="game-grid">
            {games.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                owned={ownedIds.has(g.id)}
                onOpen={onOpen}
                onToggleLibrary={onToggleLibrary}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
