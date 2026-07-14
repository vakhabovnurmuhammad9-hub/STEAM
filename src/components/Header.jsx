import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import AccountMenu from "./AccountMenu.jsx";

export function SteamLogo() {
  return (
    <svg 
      style={{
        height: "36px", 
        width: "auto",       
        fill: "#b8b6b4",     
        color: "#b8b6b4",     
        display: "block",
        flexShrink: 0
      }}
      viewBox="0 0 252 72" 
      xmlns="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/3840px-Steam_icon_logo.svg.png"
    >
      <path d="M35.63 0C16.01 0 0 16.02 0 35.64c0 14.73 9.04 27.35 21.87 32.55l10.1-14.53c-.63-.69-1.02-1.61-1.02-2.62 0-2.18 1.77-3.94 3.94-3.94 1.05 0 2 .41 2.69 1.07l14.46-10.24c-.21-.61-.34-1.27-.34-1.96 0-3.23 2.62-5.85 5.85-5.85s5.85 2.62 5.85 5.85-2.62 5.85-5.85 5.85c-.69 0-1.35-.13-1.96-.34L39.4 51.13c.66.69 1.07 1.64 1.07 2.69 0 2.18-1.77 3.94-3.94 3.94-1.01 0-1.93-.39-2.62-1.02l-14.6 10.15c4.61 1.65 9.59 2.55 14.81 2.55 19.62 0 35.64-16.01 35.64-35.64S55.25 0 35.63 0zm20.15 36.37c0-2.31-1.88-4.19-4.19-4.19a4.19 4.19 0 0 0 0 8.38c2.31 0 4.19-1.88 4.19-4.19z"/>
      
      <text 
        x="82" 
        y="50" 
        style={{
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: "42px",
          fontWeight: "800",
          letterSpacing: "2px",
          fill: "#b8b6b4"
        }}
      >
        STEAM
      </text>
      
      <text 
        x="234" 
        y="30" 
        style={{
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: "10px",
          fontWeight: "bold",
          fill: "#b8b6b4"
        }}
      >
        ®
      </text>
    </svg>
  );
}

export default function Header({
  route,
  setRoute,
  query,
  setQuery,
  onSearchSubmit,
  user,
  onLogout,
}) {
  const { t } = useTranslation();

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="logo-nav">
          <button
            className="logo"
            onClick={() => setRoute({ name: "store" })}
            style={{ 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center",
              padding: 0,
              width: "auto",      
              height: "auto"
            }}
          >
            <SteamLogo />
          </button>
          <ul className="main-nav">
            <li>
              <button
                className={route.name === "store" || route.name === "detail" ? "active" : ""}
                onClick={() => setRoute({ name: "store" })}
              >
                {t("nav.store")}
              </button>
            </li>
            <li>
              <button
                className={route.name === "community" ? "active" : ""}
                onClick={() => setRoute({ name: "community" })}
              >
                {t("nav.community")}
              </button>
            </li>
            <li>
              <button
                className={route.name === "about" ? "active" : ""}
                onClick={() => setRoute({ name: "about" })}
              >
                {t("nav.about")}
              </button>
            </li>
            <li>
              <button
                className={route.name === "support" ? "active" : ""}
                onClick={() => setRoute({ name: "support" })}
              >
                {t("nav.support")}
              </button>
            </li>
          </ul>
        </div>
        <div className="top-strip-right">
          <button
            className={route.name === "library" ? "login-link active" : "login-link"}
            style={{
              background: "none",
              border: "none",
              color: route.name === "library" ? "#66c0f4" : undefined,
            }}
            onClick={() => setRoute({ name: "library" })}
          >
            {t("library.games")}
          </button>
          <button className="install-btn">⇩ {t("header.install")}</button>
          {user ? (
            <AccountMenu
              username={user}
              onLogout={onLogout}
              onOpenLibrary={() => setRoute({ name: "library" })}
            />
          ) : (
            <button
              className="login-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setRoute({ name: "login" })}
            >
              {t("header.login")}
            </button>
          )}
          <LanguageSwitcher />
        </div>
      </div>
      {(route.name === "store" || route.name === "detail" || route.name === "about") && (
        <div className="browse-strip">
          <span className="browse-link">{t("browseBar.browse")} ▾</span>
          <span className="browse-link">{t("browseBar.recommended")} ▾</span>
          <span className="browse-link">{t("browseBar.categories")} ▾</span>
          <span className="browse-link">{t("browseBar.waysToPlay")} ▾</span>
          <span className="browse-link">{t("browseBar.specials")} ▾</span>
          <form
            className="search-box"
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit && onSearchSubmit();
            }}
          >
            <input
              type="text"
              placeholder={t("search.placeholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" aria-label={t("search.placeholder")}>
              🔍
            </button>
          </form>
        </div>
      )}
    </header>
  );
}