# Steam Clone (React + Vite + i18next)

A front-end recreation of the Steam store UI — header, animated hero
carousel, store grid, a game detail page, and a client Library page —
fully localized with **i18next** into 4 languages: **Russian, English,
Uzbek, Turkish**.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                 – top-level routing (store / detail / library) + library state
  i18n.js                 – i18next setup, 4 languages, remembers choice in localStorage
  styles.css               – Steam's dark theme, all component styles & animations
  utils.js                 – date/number/playtime formatting helpers
  locales/
    en.json  ru.json  uz.json  tr.json   – all UI strings + game copy
  data/
    games.js               – game catalog (prices, dates, tags, gradients…)
  components/
    Header.jsx              – logo, nav, search, install button, language switcher
    LanguageSwitcher.jsx     – the flag/language dropdown (🇷🇺 🇬🇧 🇺🇿 🇹🇷)
    HeroCarousel.jsx         – auto-playing animated banner (Ken Burns pan)
    GameCard.jsx             – store grid capsule card
    Footer.jsx
  pages/
    StorePage.jsx            – hero + Popular/Specials/New sections + search
    GameDetailPage.jsx       – screenshots strip, about, buy panel (like a real store page)
    LibraryPage.jsx          – sidebar (Favorites/All games) + game grid, like Steam client
```

## How the language switch works

Every visible string (nav labels, buttons, genres, tags, game
descriptions, review scores, footer…) is pulled from
`t("some.key")` via `react-i18next`. Picking a language in the
dropdown calls `i18n.changeLanguage(code)`, which instantly re-renders
every component that uses `useTranslation()` — no reload needed — and
remembers the choice for next time.

## Notes

- Game "cover art" is rendered as CSS gradients + title text instead of
  real box-art images, so the project is self-contained and has no
  external/copyrighted image dependencies.
- This is an educational/portfolio clone, not affiliated with Valve
  Corporation or Steam.
