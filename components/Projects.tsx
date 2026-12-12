import { getProjects } from '@/lib/project-media'
import { ProjectCard } from '@/components/ProjectCard'

export async function Projects({ featured = false }: { featured?: boolean }) {
  const projects = await getProjects()
  const selection = featured ? projects.filter(project => project.featured) : projects
  return <div className={`projects-grid ${featured ? 'featured-grid' : ''}`}>{selection.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
}
