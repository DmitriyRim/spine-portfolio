import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import "./Footer.css";

export function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isAboutPage = pathname === "/about";

  return (
    <footer className="footer">
      <span>{t.footer.copyright}</span>
      {isAboutPage ? (
        <Link to="/">{t.footer.back}</Link>
      ) : (
        <span>{t.footer.tagline}</span>
      )}
    </footer>
  );
}
