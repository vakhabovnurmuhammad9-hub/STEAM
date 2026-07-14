import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-brand">
            <div className="footer-logo">STEAM</div>
            <div className="footer-sublogo">VALVE</div>
          </div>
          <div className="footer-col">
            <h4>{t("footer.steamTitle")}</h4>
            <a href="#">{t("footer.aboutSteam")}</a>
            <a href="#">{t("footer.subscriberAgreement")}</a>
            <a href="#">{t("footer.steamworks")}</a>
            <a href="#">{t("footer.distribution")}</a>
            <a href="#">{t("footer.giftCards")}</a>
          </div>
          <div className="footer-col">
            <h4>{t("footer.valveTitle")}</h4>
            <a href="#">{t("footer.aboutSteam")}</a>
            <a href="#">{t("footer.jobs")}</a>
            <a href="#">{t("footer.hardware")}</a>
            <a href="#">{t("footer.recycling")}</a>
          </div>
          <div className="footer-col">
            <h4>{t("footer.legalTitle")}</h4>
            <a href="#">{t("footer.privacy")}</a>
            <a href="#">{t("footer.accessibility")}</a>
            <a href="#">{t("footer.legalPolicies")}</a>
            <a href="#">{t("footer.cookies")}</a>
            <a href="#">{t("footer.refunds")}</a>
          </div>
          <div className="footer-col">
            <h4>{t("footer.moreTitle")}</h4>
            <a href="#">{t("footer.installSteam")}</a>
            <a href="#">{t("footer.installMobile")}</a>
            <a href="#">{t("footer.support")}</a>
            <a href="#">{t("footer.myAccount")}</a>
          </div>
        </div>
        <div className="footer-social">
          <a href="#" aria-label="YouTube">▶</a>
          <a href="#" aria-label="Discord">◆</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="X">✕</a>
        </div>
        <p className="footer-rights">{t("footer.rights")}</p>
      </div>
    </footer>
  );
}
