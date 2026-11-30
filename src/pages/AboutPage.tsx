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
        <Panel eyebrow={t.about.skills.eyebrow} title={t.about.skills.title}>
          <div className="skill-list">
            {skillItems.map((skill, index) => (
              <span className="skill" key={skill.en}>
                <span className="skill-mark" aria-hidden="true">
                  {skillMarks[index % skillMarks.length]}
                </span>
                {skill[language]}
              </span>
            ))}
          </div>
        </Panel>

        <Panel eyebrow={t.about.tools.eyebrow} title={t.about.tools.title}>
          <div className="tools-grid">
            {toolItems.map((tool) => (
              <div className="tool-card" key={tool}>
                <span className="tool-card-icon">
                  {toolArt[tool] ? (
                    <img src={toolArt[tool]} alt="" />
                  ) : (
                    <span className="tool-fallback tool-fallback--ae">Ae</span>
                  )}
                </span>
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="section about-grid about-grid--details">
        <Panel
          eyebrow={t.about.experience.eyebrow}
          title={t.about.experience.title}
          className="experience-panel"
        >
          <div className="timeline">
            {experience.map((item) => (
              <div className="timeline-item" key={item.id}>
                <div className="timeline-topline">
                  <h3>{item.title[language]}</h3>
                  <span>{item.period[language]}</span>
                </div>
                <p className="timeline-description">
                  {item.description[language]}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel eyebrow={t.about.process.eyebrow} title={t.about.process.title}>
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
