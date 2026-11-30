import { Link } from 'react-router-dom'
import { CtaSection } from '../components/CtaSection'
import { Hero } from '../components/Hero'
import { ProjectGrid } from '../components/ProjectGrid'
import { SectionHead } from '../components/SectionHead'
import { Showroom } from '../components/Showroom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'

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
        <a className="btn" href="#works">
          {t.home.hero.primaryAction}{' '}
          <span aria-hidden="true">↗</span>
        </a>
        <Link className="btn secondary" to="/about">
          {t.home.hero.secondaryAction}
        </Link>
      </Hero>

      <section className="section" id="works">
        <SectionHead
          eyebrow={t.home.projects.eyebrow}
          title={t.home.projects.title}
          aside={<span className="subtle">{t.home.projects.note}</span>}
        />
        <ProjectGrid />
      </section>

      <Showroom />
      <CtaSection />
    </>
  )
}
