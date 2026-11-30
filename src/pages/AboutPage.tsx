import { Hero } from '../components/Hero'
import { Panel } from '../components/Panel'
import {
  contacts,
  experience,
  processSteps,
  site,
  skillItems,
  toolItems,
} from '../data/portfolio'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'
import toolSpine from '../assets/generated/tool-spine.png'
import toolUnity from '../assets/generated/tool-unity.png'
import toolPhotoshop from '../assets/generated/tool-photoshop.png'
import toolAseprite from '../assets/generated/tool-aseprite.png'
import leafMark from '../assets/generated/leaf-mark.png'
import './AboutPage.css'

const toolArt: Record<string, string> = {
  Spine: toolSpine,
  Unity: toolUnity,
  Photoshop: toolPhotoshop,
  Aseprite: toolAseprite,
}

const skillMarks = ['◉', '⌘', '▦', '✧', '➜', '⚔', '✦', '↗']

export default function AboutPage() {
  const { language, t } = useLanguage()
  useDocumentTitle(t.meta.about)

  return (
    <>
      <Hero
        variant="about"
        eyebrow={t.about.hero.eyebrow}
        title={t.about.hero.title}
        subtitle={t.about.hero.subtitle}
        description={t.about.hero.description}
      >
        <a className="btn" href={`mailto:${site.email}`}>
          {t.about.hero.action} <span aria-hidden="true">↗</span>
        </a>
      </Hero>

      <section className="section about-grid about-grid--skills">
        <Panel
          eyebrow={t.about.skills.eyebrow}
          title={t.about.skills.title}
          className="technical-skills-panel"
        >
          <div className="technical-skills">

            {t.about.skills.categories.map((category, index) => (
              <div
                className="skill-category"
                key={category.id}
              >
                <div className="skill-category-heading">
                  <span className="category-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{category.title}</h3>
                </div>

                <div className="skill-list">
                  {category.items.map((item) => (
                    <span className="skill" key={item}>
                      <span className="skill-mark" aria-hidden="true">
                        ✦
                      </span>
                      {item}
                    </span>
                  ))}
                </div>

                {category.note && (
                  <p className="skill-category-note">
                    {category.note}
                  </p>
                )}
              </div>
            ))}

          </div>
        </Panel>
        <Panel
          eyebrow={t.about.competencies.eyebrow}
          title={t.about.competencies.title}
          className="competencies-panel"
        >
          <div className="competency-list">
            {t.about.competencies.items.map((item, index) => (
              <div className="competency-item" key={item}>
                <span className="competency-mark" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </span>

                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="languages-block">
            <div className="languages-heading">
              <span className="language-leaf" aria-hidden="true">
                ✦
              </span>
              <h3>{t.about.competencies.languagesTitle}</h3>
            </div>

            <div className="languages-list">
              {t.about.competencies.languages.map((language) => (
                <div className="language-item" key={language.name}>
                  <span className="language-name">
                    {language.name}
                  </span>

                  <span className="language-level">
                    {language.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

      </section>
      <section className="section about-grid about-grid--details">
        <Panel
          eyebrow={t.about.experience.eyebrow}
          title={t.about.experience.title}
          className="experience-panel"
        >
          <article className="experience-company">

            <header className="experience-company-header">
              <div>
                <h3>{t.about.experience.company}</h3>
                <span className="company-period">
                  {t.about.experience.companyPeriod}
                </span>
              </div>

              <span className="company-mark" aria-hidden="true">
                ✦
              </span>
            </header>

            <p className="company-note">
              {t.about.experience.companyNote}
            </p>

            <div className="timeline">
              {t.about.experience.positions.map((position) => (
                <article className="timeline-item" key={position.id}>

                  <div className="timeline-topline">
                    <h4>{position.title}</h4>
                    <span>{position.period}</span>
                  </div>

                  <ul className="timeline-description">
                    {position.responsibilities.map((item, index) => (
                      <li key={`${position.id}-${index}`}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {position.workload && (
                    <div className="workload-note">
                      <span className="workload-icon">✦</span>
                      <span>
                        <b>
                          {language === 'ru'
                            ? 'Проектная нагрузка:'
                            : 'Project workload:'}
                        </b>{' '}
                        {position.workload}
                      </span>
                    </div>
                  )}

                </article>
              ))}
            </div>

            <div className="experience-results">
              <h4>{t.about.experience.resultsTitle}</h4>

              <ul>
                {t.about.experience.results.map((result, index) => (
                  <li key={index}>{result}</li>
                ))}
              </ul>
            </div>

            <div className="experience-projects">
              <h4>{t.about.experience.projectsTitle}</h4>

              <div className="project-tags">
                {t.about.experience.projects.map((project) => (
                  <span className="project-tag" key={project}>
                    {project}
                  </span>
                ))}
              </div>
            </div>

          </article>
        </Panel>

        <Panel
          eyebrow={t.about.process.eyebrow}
          title={t.about.process.title}
        >
          <div className="process">
            {processSteps.map((step) => (
              <div className="process-step" key={step.id}>
                <span className="step-icon" aria-hidden="true">
                  {step.icon}
                </span>

                <span className="process-copy">
                  <b>
                    {step.number} · {step.title[language]}
                  </b>
                  <span>{step.description[language]}</span>
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="section contact-panel">
        <div className="contact-copy">
          <div className="eyebrow">{t.about.contact.eyebrow}</div>
          <h2>{t.about.contact.title}</h2>
          <p className="subtle">{t.about.contact.description}</p>
          <div className="contact-row">
            {contacts.map((contact) => (
              <a
                key={contact.id}
                href={contact.href}
                {...(contact.external
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                {contact.icon ? (
                  <span aria-hidden="true">{contact.icon} </span>
                ) : null}
                {contact.label}
                {contact.external ? <span aria-hidden="true"> ↗</span> : null}
              </a>
            ))}
          </div>
        </div>
        <img
          className="contact-leaf-art"
          src={leafMark}
          alt=""
          aria-hidden="true"
        />
      </section>
    </>
  )
}
