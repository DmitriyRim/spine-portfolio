import { Link, useLocation } from "react-router-dom";
import { site } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import leafMark from "../assets/generated/leaf-heading-marker.webp";
import "./Footer.css";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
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

function isConfiguredProfile(url: string, root: string) {
  return Boolean(url) && url.replace(/\/$/, "") !== root;
}

export function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isAboutPage = normalizedPath.endsWith("/about");

  const socialLinks = [
    {
      id: "linkedin",
      label: "LinkedIn",
      mark: "in",
      href: site.linkedin,
      root: "https://www.linkedin.com",
    },
  ].filter((item) => isConfiguredProfile(item.href, item.root));
  const hasConfiguredEmail = site.email && !site.email.endsWith("@example.com");

  return (
    <footer className="site-footer">
      <div className="site-footer__scene" aria-hidden="true" />
      <div className="site-footer__top-divider" aria-hidden="true">
        <span>✧</span>
      </div>

      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link
              className="site-footer__brand-mark"
              to="/"
              aria-label={t.brand.name}
            >
              <img src={leafMark} alt="" />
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
            aria-label={t.header.navigationLabel}
          >
            <h2>{t.footer.navigationTitle}</h2>
            <Link to="/" aria-current={!isAboutPage ? "page" : undefined}>
              {t.nav.portfolio}
              <ExternalArrow />
            </Link>
            <Link to="/about" aria-current={isAboutPage ? "page" : undefined}>
              {t.nav.about}
              <ExternalArrow />
            </Link>
          </nav>

          <div className="site-footer__contact">
            <h2>{t.footer.contactTitle}</h2>
            {hasConfiguredEmail ? (
              <a className="site-footer__email" href={`mailto:${site.email}`}>
                <MailIcon />
                <span>{site.email}</span>
              </a>
            ) : null}

            {socialLinks.length > 0 ? (
              <div
                className="site-footer__socials"
                role="group"
                aria-label={t.footer.contactTitle}
              >
                {socialLinks.map((item) => (
                  <a
                    className={`site-footer__social site-footer__social--${item.id}`}
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <span aria-hidden="true">{item.mark}</span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="site-footer__bottom">
          <span className="site-footer__copyright">{t.footer.copyright}</span>
          <span className="site-footer__tagline">{t.footer.tagline}</span>
          <Link className="site-footer__back" to="/#works">
            {t.footer.back}
          </Link>
        </div>
      </div>
    </footer>
  );
}
