import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { projects, type Project } from '@/lib/projects'
import { NillarVisual } from '@/components/NillarVisual'

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-image-link" aria-label={`Explore ${project.name}`}>
        {project.slug === 'nillar' ? <NillarVisual compact /> : (
          <div className={`project-image project-image-${project.slug}`}>
            <div className="browser-bar" aria-hidden="true"><span /><span /><span /><i>{new URL(project.url).hostname}</i></div>
            <Image src={project.imgLight} alt={project.imageAlt} sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 540px" className="project-screenshot" />
          </div>
        )}
        <span className="project-image-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </Link>
      <div className="project-card-body">
        <div className="project-card-meta"><span>{project.category}</span><span className="mono">0{index + 1}</span></div>
        <h3><Link href={`/projects/${project.slug}`}>{project.name}<ArrowUpRight size={21} strokeWidth={1.5} aria-hidden="true" /></Link></h3>
        <p>{project.description}</p>
        <div className="project-impact"><span className="impact-marker" aria-hidden="true" /><span>{project.impact}</span></div>
        <Link href={`/projects/${project.slug}`} className="text-link project-detail-link">Explore the project<ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </article>
  )
}

export function Projects({ featured = false }: { featured?: boolean }) {
  const selection = featured ? projects.filter(project => project.featured) : projects
  return <div className={`projects-grid ${featured ? 'featured-grid' : ''}`}>{selection.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
}
