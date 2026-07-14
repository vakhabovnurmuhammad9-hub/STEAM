import { useTranslation } from "react-i18next";
import WideCapsule from "./WideCapsule.jsx";

export default function CuratorRow({ tag, games, onOpen }) {
  const { t } = useTranslation();

  return (
    <div className="curator-col">
      <h3 className="curator-title">{t(`tags.${tag}`)}</h3>
      <span className="curator-sub">{t("store.curatedLabel")}</span>
      <div className="curator-grid">
        {games.map((g) => (
          <WideCapsule key={g.id} game={g} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}
