import { Link } from 'react-router-dom'
import { CtaSection } from '../components/CtaSection'
import { Hero } from '../components/Hero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'
import Showreels from '../components/showreels/Showreels'
import SoloAnimations from '../components/solo-animations/SoloAnimations'

export default function HomePage() {
  const { t } = useLanguage()
  useDocumentTitle(t.meta.home)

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
        <a className="btn" href="#showreels">
          {t.home.hero.primaryAction}{' '}
          <span aria-hidden="true">↗</span>
        </a>
        <Link className="btn secondary" to="/about">
          {t.home.hero.secondaryAction}
        </Link>
      </Hero>

      <Showreels />
      <div className="showcase-divider" aria-hidden="true">
        <span />
      </div>
      <SoloAnimations />
      <CtaSection />
    </>
  )
}
