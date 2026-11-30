import type { Project } from '../data/portfolio'
import { useLanguage } from '../i18n/useLanguage'
import './ProjectCard.css'

export function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage()

  return (
    <article className="project-card">
      <div
        className="project-art"
        role="img"
        aria-label={project.label[language]}
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(10, 25, 22, 0.05), rgba(10, 25, 22, 0.5)), url(${project.image})`,
        }}
      >
        <span className="art-label">{project.label[language]}</span>
      </div>
      <div className="project-info">
        <h3>{project.title[language]}</h3>
        <div className="project-meta">
          <span>{project.category[language]}</span>
          <span className="pill">{project.tag}</span>
        </div>
      </div>
    </article>
  )
}
