import { useState } from "react";
import { useTranslation } from "react-i18next";
import { games } from "../data/games.js";

const hubIds = ["forza", "sekiro", "palworld", "thelongdark", "gris", "slayspire"];
const guideCounts = { forza: 3745, sekiro: 13, palworld: 2, thelongdark: 70, gris: 34, slayspire: 512 };

const contentTiles = games.slice(0, 10);

const tabs = ["tabAll", "tabScreenshots", "tabArtwork", "tabBroadcasts", "tabVideos", "tabWorkshop", "tabNews", "tabGuides", "tabReviews"];

export default function CommunityPage({ onOpen }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("tabAll");
  const [sort, setSort] = useState("sortPopular");

  return (
    <div className="community-page">
      <div className="community-hero">
        <h1>{t("community.title")}</h1>
        <p className="community-subtitle">{t("community.subtitle")}</p>
      </div>

      <div className="community-panels">
        <div className="community-panel community-welcome">
          <h3>{t("community.welcomeTitle")}</h3>
          <p>{t("community.welcomeText")}</p>
          <div className="community-actions">
            <button className="btn-green-outline">{t("community.login")}</button>
            <span className="or-label">{t("community.orLabel")}</span>
            <button className="btn-green">{t("community.register")}</button>
          </div>
          <p className="community-footnote">
            {t("community.firstTime")} <a href="#">{t("community.learnMore")}</a>.
          </p>
        </div>

        <div className="community-panel community-hubs">
          <h4 className="panel-label">{t("community.popularHubs")}</h4>
          <ul className="hub-list">
            {hubIds.map((id) => {
              const g = games.find((game) => game.id === id);
              if (!g) return null;
              return (
                <li key={id} className="hub-item" onClick={() => onOpen && onOpen(id)}>
                  <span
                    className="hub-icon"
                    style={{
                      background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})`,
                    }}
                  />
                  <span className="hub-info">
                    <span className="hub-name">{t(`games.${g.i18nKey}.title`)}</span>
                    <span className="hub-meta">{t("community.newGuides", { count: guideCounts[id] })}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="community-panel community-find">
          <h4 className="panel-label">{t("community.findHubs")}</h4>
          <input type="text" placeholder={t("community.findHubsPlaceholder")} className="community-search" />
          <h4 className="panel-label" style={{ marginTop: 18 }}>
            {t("community.findPeople")}
          </h4>
          <input type="text" placeholder={t("community.findPeoplePlaceholder")} className="community-search" />
        </div>
      </div>

      <div className="community-toolbar">
        <div className="community-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {t(`community.${tab}`)}
            </button>
          ))}
        </div>
        <div className="community-sort">
          <button
            className={sort === "sortPopular" ? "active" : ""}
            onClick={() => setSort("sortPopular")}
          >
            {t("community.sortPopular")}
          </button>
          <button
            className={sort === "sortRecent" ? "active" : ""}
            onClick={() => setSort("sortRecent")}
          >
            {t("community.sortRecent")}
          </button>
        </div>
      </div>

      <div className="community-grid">
        {contentTiles.map((g) => (
          <button
            key={g.id}
            className="community-tile"
            style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
            onClick={() => onOpen && onOpen(g.id)}
          >
            <span className="community-tile-caption">
              {t("community.byLabel")} {t(`games.${g.i18nKey}.title`)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
