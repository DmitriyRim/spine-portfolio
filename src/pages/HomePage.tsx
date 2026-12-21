import { Icon } from "../components/Icon";
import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/useLanguage";
import SelectedWorks from "../components/selected-works/SelectedWorks";
import AnimationShowroom from "../components/AnimationShowroom";

export default function HomePage() {
  const { t } = useLanguage();
  useDocumentTitle(t.meta.home);

  return (
    <>
      <Hero
        eyebrow={t.home.hero.eyebrow}
        title={
          <>
            {t.home.hero.titleLine1}
            <br />
            {t.home.hero.titleLine2}
          </>
        }
        description={t.home.hero.description}
      >
        <a className="btn" href="#selected-works">
          {t.home.hero.primaryAction} <Icon name="diagonal" size={14} />
        </a>
        <Link className="btn secondary" to="/about">
          {t.home.hero.secondaryAction}
        </Link>
      </Hero>

      <SelectedWorks />
      <div className="showcase-divider" aria-hidden="true">
        <span />
      </div>
      <AnimationShowroom />
    </>
  );
}
