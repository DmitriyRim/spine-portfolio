import { Link, NavLink } from "react-router-dom";
import { site } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import { LanguageSwitcher } from "./LanguageSwitcher";
import leafMark from "../assets/logo.png";
import "./Header.css";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label={t.brand.name}>
        <img className="brand-mark" src={leafMark} alt="" />
        <span className="sr-only">{t.brand.name}</span>
      </Link>

      <nav className="nav" aria-label={t.header.navigationLabel}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          {t.nav.portfolio}
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          {t.nav.about}
        </NavLink>
      </nav>

      <div className="header-actions">
        {(site.email || site.linkedin) && (
          <div className="header-social">
            {site.email && (
              <a
                className="icon-link"
                href={`mailto:${site.email}`}
                aria-label={t.header.emailLabel}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 6.5h17v11h-17z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </a>
            )}
            {site.linkedin && (
              <a
                className="icon-link header-linkedin"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={t.header.linkedinLabel}
              >
                <span aria-hidden="true">in</span>
              </a>
            )}
          </div>
        )}
        <LanguageSwitcher />
      </div>
    </header>
  );
}
