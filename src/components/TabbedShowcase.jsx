import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { games as allGames } from "../data/games.js";
import { gradientStyle, capsuleImg, heroImg, formatDate, formatNumber } from "../utils.js";

export default function TabbedShowcase({ onOpen }) {
  const { t, i18n } = useTranslation();

  const tabs = useMemo(
    () => [
      {
        key: "newReleases",
        label: t("store.tabNewReleases"),
        list: [...allGames].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)),
      },
      {
        key: "topSellers",
        label: t("store.tabTopSellers"),
        list: [...allGames].sort((a, b) => b.reviewCount - a.reviewCount),
      },
      {
        key: "upcoming",
        label: t("store.tabUpcoming"),
        list: [...allGames].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)),
      },
      {
        key: "specials",
        label: t("store.tabSpecials"),
        list: [...allGames].filter((g) => g.discount > 0).sort((a, b) => b.discount - a.discount),
      },
      {
        key: "free",
        label: t("store.tabFree"),
        list: [...allGames].sort((a, b) => a.price - b.price),
      },
    ],
    [t]
  );

  const [tabIndex, setTabIndex] = useState(0);
  const [selected, setSelected] = useState(0);

  const activeTab = tabs[tabIndex];
  const list = activeTab.list.slice(0, 6);
  const game = list[Math.min(selected, list.length - 1)] || list[0];
  if (!game) return null;
  const finalPrice = game.price * (1 - game.discount / 100);

  return (
    <div className="tabbed-showcase">
      <div className="tabbed-tabs">
        {tabs.map((tb, i) => (
          <button
            key={tb.key}
            className={i === tabIndex ? "active" : ""}
            onClick={() => {
              setTabIndex(i);
              setSelected(0);
            }}
          >
            {tb.label}
          </button>
        ))}
      </div>
      <div className="tabbed-body">
        <ul className="tabbed-list">
          {list.map((g, i) => (
            <li key={g.id} className={i === selected ? "active" : ""}>
              <button onClick={() => setSelected(i)}>
                <span className="tabbed-thumb" style={gradientStyle(g.gradient)}>
                  <img
                    src={capsuleImg(g.appid)}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </span>
                <span className="tabbed-meta">
                  <span className="tabbed-name">{t(`games.${g.i18nKey}.title`)}</span>
                  <span className="tabbed-tags">
                    {g.tags.slice(0, 3).map((tag) => t(`tags.${tag}`)).join(", ")}
                  </span>
                  <span className="tabbed-date">
                    {t("store.releaseDateLabel")} {formatDate(g.releaseDate, i18n.language)}
                  </span>
                </span>
                <span className="tabbed-price">
                  {g.discount > 0 && <span className="discount-pct">-{g.discount}%</span>}
                  <span className="final">
                    ${(g.price * (1 - g.discount / 100)).toFixed(2)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="tabbed-detail" onClick={() => onOpen(game.id)}>
          <div className="tabbed-detail-title">{t(`games.${game.i18nKey}.title`)}</div>
          <div className="tabbed-detail-sub">{t("store.allReviews")}</div>
          <div className="review-line">
            {t(`reviewScore.${game.reviewScore}`)} ({formatNumber(game.reviewCount, i18n.language)})
          </div>
          <div className="tag-cloud">
            {game.tags.slice(0, 4).map((tag) => (
              <span className="tag-pill" key={tag}>
                {t(`tags.${tag}`)}
              </span>
            ))}
          </div>
          <div className="tabbed-detail-shots">
            {[0, 1].map((i) => (
              <div className="tabbed-detail-shot" key={i}>
                <img
                  src={heroImg(game.appid)}
                  alt=""
                  style={{ objectPosition: `${20 + i * 30}% center` }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
