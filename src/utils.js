export const gradientStyle = (colors, angle = 135) => ({
  background: `linear-gradient(${angle}deg, ${colors[0]}, ${colors[1]})`,
});


const STEAM_CDN = "https://cdn.akamai.steamstatic.com/steam/apps";

export const capsuleImg = (appid) => `${STEAM_CDN}/${appid}/header.jpg`;
export const heroImg = (appid) => `${STEAM_CDN}/${appid}/library_hero.jpg`;
export const coverImg = (appid) => `${STEAM_CDN}/${appid}/library_600x900.jpg`;

const localeMap = { en: "en-US", ru: "ru-RU", uz: "uz-UZ", tr: "tr-TR" };

export const formatDate = (isoDate, lng) => {
  const locale = localeMap[lng] || "en-US";
  try {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
};

export const formatNumber = (n, lng) => {
  const locale = localeMap[lng] || "en-US";
  try {
    return new Intl.NumberFormat(locale).format(n);
  } catch {
    return n;
  }
};

export const formatPlaytime = (minutes, t) => {
  if (!minutes || minutes <= 0) return t("library.notPlayed");
  if (minutes < 60) return `${minutes} ${t("library.minutes")}`;
  const hrs = (minutes / 60).toFixed(1).replace(/\.0$/, "");
  return `${hrs} ${t("library.hours")}`;
};
