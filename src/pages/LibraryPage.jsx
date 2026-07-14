import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { getGame } from "../data/games.js";
import { gradientStyle, formatPlaytime, coverImg } from "../utils.js";

export default function LibraryPage({ owned, onOpen, onBackToStore }) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState(null);

  const ownedGames = useMemo(
    () =>
      owned
        .map((entry) => ({ ...entry, game: getGame(entry.id) }))
        .filter((e) => e.game),
    [owned]
  );

  const favorites = ownedGames.filter((e) => e.favorite);
  const rest = ownedGames.filter((e) => !e.favorite);

  const visible = useMemo(() => {
    const list = selected
      ? ownedGames.filter((e) => e.id === selected)
      : ownedGames;
    if (!filter.trim()) return list;
    const q = filter.toLowerCase();
    return list.filter((e) => t(`games.${e.game.i18nKey}.title`).toLowerCase().includes(q));
  }, [ownedGames, filter, selected, t]);

  const sorted = [...visible].sort((a, b) =>
    t(`games.${a.game.i18nKey}.title`).localeCompare(t(`games.${b.game.i18nKey}.title`))
  );

  return (
    <div className="library-shell">
      <aside className="library-sidebar">
        <button className="lib-home-btn" onClick={onBackToStore}>
          🏠 {t("library.home")}
        </button>
        <div className="lib-search">
          <input
            placeholder={t("library.searchLibrary")}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        <div className="lib-section-label">
          <span>{t("library.favorites")}</span>
          <span>{favorites.length}</span>
        </div>
        <ul className="lib-game-list">
          {favorites.map((e) => (
            <li key={e.id}>
              <button
                className={selected === e.id ? "active" : ""}
                onClick={() => setSelected(selected === e.id ? null : e.id)}
              >
                <span className="lib-dot" />
                {t(`games.${e.game.i18nKey}.title`)}
              </button>
            </li>
          ))}
        </ul>

        <div className="lib-section-label">
          <span>{t("library.freshIndies")}</span>
          <span>{rest.length}</span>
        </div>
        <ul className="lib-game-list">
          {rest.map((e) => (
            <li key={e.id}>
              <button
                className={selected === e.id ? "active" : ""}
                onClick={() => setSelected(selected === e.id ? null : e.id)}
              >
                <span className="lib-dot" />
                {t(`games.${e.game.i18nKey}.title`)}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="library-main">
        <div className="library-header">
          <h1>{t("library.games")}</h1>
          <span className="count">({ownedGames.length})</span>
          <select className="sort-select" defaultValue="alpha">
            <option value="alpha">{t("library.sortBy")}: {t("library.alphabetical")}</option>
          </select>
        </div>
        <div className="library-grid">
          {sorted.map((e) => (
            <div className="library-tile" key={e.id} onClick={() => onOpen(e.id)}>
              <div className="cover" style={gradientStyle(e.game.gradient)}>
                <img
                  className="cover-img"
                  src={coverImg(e.game.appid)}
                  alt=""
                  loading="lazy"
                  onError={(ev) => {
                    ev.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <div className="info">
                <div className="game-name">{t(`games.${e.game.i18nKey}.title`)}</div>
                <div className="playtime">
                  {t("library.total")} {formatPlaytime(e.totalMinutes, t)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
