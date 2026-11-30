import { projects } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'
import './ProjectGrid.css'

export function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
