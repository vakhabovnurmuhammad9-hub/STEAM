import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import StorePage from "./pages/StorePage.jsx";
import GameDetailPage from "./pages/GameDetailPage.jsx";
import LibraryPage from "./pages/LibraryPage.jsx";
import CommunityPage from "./pages/CommunityPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import { libraryOwned as initialOwned } from "./data/games.js";

export default function App() {
  const [route, setRoute] = useState({ name: "store" });
  const [prevRoute, setPrevRoute] = useState({ name: "store" });
  const [query, setQuery] = useState("");
  const [owned, setOwned] = useState(initialOwned);
  const [user, setUser] = useState(null);

  const ownedIds = new Set(owned.map((o) => o.id));

  const openGame = (id) => setRoute({ name: "detail", id });

  const toggleLibrary = (id) => {
    setOwned((prev) => {
      const exists = prev.some((o) => o.id === id);
      if (exists) return prev.filter((o) => o.id !== id);
      return [...prev, { id, favorite: false, totalMinutes: 0, twoWeekMinutes: 0 }];
    });
  };

  const navigate = (r) => {
    setQuery("");
    if (r.name === "login") setPrevRoute(route);
    setRoute(r);
  };

  const handleLoginSuccess = (name) => {
    setUser(name);
    setRoute(prevRoute.name === "login" ? { name: "store" } : prevRoute);
  };

  const handleLogout = () => {
    setUser(null);
    setRoute({ name: "store" });
  };

  return (
    <div className="app-shell">
      <Header
        route={route}
        setRoute={navigate}
        query={query}
        setQuery={setQuery}
        user={user}
        onLogout={handleLogout}
      />
      <div className="app-body">
        {route.name === "store" && (
          <StorePage
            query={query}
            ownedIds={ownedIds}
            onOpen={openGame}
            onToggleLibrary={toggleLibrary}
          />
        )}
        {route.name === "detail" && (
          <GameDetailPage
            gameId={route.id}
            owned={ownedIds.has(route.id)}
            onBack={() => setRoute({ name: "store" })}
            onToggleLibrary={toggleLibrary}
          />
        )}
        {route.name === "library" && (
          <LibraryPage
            owned={owned}
            onOpen={openGame}
            onBackToStore={() => setRoute({ name: "store" })}
          />
        )}
        {route.name === "community" && <CommunityPage onOpen={openGame} />}
        {route.name === "about" && <AboutPage setRoute={setRoute} />}
        {route.name === "support" && <SupportPage onOpen={openGame} />}
        {route.name === "login" && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setRoute(prevRoute)}
          />
        )}
      </div>
      {route.name !== "library" && route.name !== "login" && <Footer />}
    </div>
  );
}
