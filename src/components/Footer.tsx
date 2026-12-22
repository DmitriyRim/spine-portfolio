import { Link, useLocation } from "react-router-dom";
import { site } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import logo from "../assets/lantern.png";
import "./Footer.css";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
      <path d="M8 11v5.5M11.5 11v5.5m0-3a2.5 2.5 0 0 1 5 0v3" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.5 12.5 12 4m-6.5 0H12v6.5" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const hasContacts = Boolean(site.email || site.linkedin);
  return (
    <footer className="site-footer">
      <div className="site-footer__scene" aria-hidden="true" />
      <div className="site-footer__top-divider" aria-hidden="true">
        <span>✧</span>
      </div>

      <div className="site-footer__inner">
        <div
          className={
            hasContacts
              ? "site-footer__main"
              : "site-footer__main site-footer__main--compact"
          }
        >
          <div className="site-footer__brand">
            <Link
              className="site-footer__brand-mark"
              to="/"
              aria-label={t.brand.name}
            >
              <img src={logo} alt="" />
            </Link>
            <div className="site-footer__brand-copy">
              <Link className="site-footer__brand-name" to="/">
                {t.brand.name}
              </Link>
              <p className="site-footer__role">{t.about.hero.subtitle}</p>
              <p className="site-footer__description">
                {t.home.hero.description}
              </p>
            </div>
          </div>

          <nav
            className="site-footer__navigation"
            aria-label={t.footer.navigationTitle}
          >
            <h2>{t.footer.navigationTitle}</h2>
            <Link
              to="/"
              aria-current={normalizedPath === "/" ? "page" : undefined}
            >
              {t.nav.portfolio}
              <ExternalArrow />
            </Link>
            <Link
              to="/about"
              aria-current={normalizedPath === "/about" ? "page" : undefined}
            >
              {t.nav.about}
              <ExternalArrow />
            </Link>
          </nav>

          {hasContacts && (
            <div className="site-footer__contact">
              <h2>{t.footer.contactTitle}</h2>
              {site.email ? (
                <a
                  className="site-footer__contact-link"
                  href={`mailto:${site.email}`}
                >
                  <MailIcon />
                  <span>{site.email}</span>
                </a>
              ) : null}

              {site.linkedin && (
                <a
                  className="site-footer__contact-link"
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="site-footer__bottom">
          <span className="site-footer__copyright">{t.footer.copyright}</span>
          <span className="site-footer__tagline">{t.footer.tagline}</span>
          <Link className="site-footer__back" to="/#selected-works">
            {t.footer.back}
          </Link>
        </div>
      </div>
    </footer>
  );
}
