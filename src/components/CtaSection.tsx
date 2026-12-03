import { site } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import leafMark from "../assets/generated/leaf-heading-marker.webp";
import "./CtaSection.css";

export function CtaSection() {
  const { t } = useLanguage();

  return (
    <section className="cta">
      <img className="cta-leaf" src={leafMark} alt="" />
      <div className="cta-copy">
        <h3>{t.home.cta.title}</h3>
        <p className="subtle">{t.home.cta.description}</p>
      </div>
      <a className="btn" href={`mailto:${site.email}`}>
        {t.home.cta.button} <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
