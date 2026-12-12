import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/projects'
import { getProjects } from '@/lib/project-media'
import { jsonLd, pageMetadata, site } from '@/lib/site'
import { NillarVisual } from '@/components/NillarVisual'
import { ContactSection } from '@/components/ContactSection'
import { ProjectScreenshot } from '@/components/ProjectScreenshot'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })) }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  return project ? pageMetadata(project.name, project.longDescription, `/projects/${slug}`) : { title: 'Project not found', robots: { index: false } }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const allProjects = await getProjects()
  const project = allProjects.find(item => item.slug === slug)
  if (!project) notFound()
  const nextProject = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length]
  const structuredData = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'CreativeWork', name: project.name, description: project.longDescription, url: `${site.url}/projects/${slug}`, about: project.category, creator: { '@id': `${site.url}/#person` }, sameAs: project.url },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/projects` },
        { '@type': 'ListItem', position: 3, name: project.name, item: `${site.url}/projects/${slug}` },
      ] },
    ],
  }
  return (
    <main className="page-width inner-page project-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Link href="/projects" className="text-link back-link"><ArrowLeft size={15} aria-hidden="true" />All projects</Link>
      <header className="project-page-header"><div><p className="eyebrow">{project.category}</p><h1>{project.name}</h1><p>{project.description}</p></div><a href={project.url} target="_blank" rel="noopener noreferrer" className="button-primary">Visit website<ArrowUpRight size={16} aria-hidden="true" /></a></header>
      <div className="project-hero-image">{slug === 'nillar' && !project.screenshot ? <NillarVisual /> : <ProjectScreenshot project={project} priority sizes="(max-width: 1200px) 100vw, 1120px" />}</div>
      <div className="case-study-layout">
        <aside className="case-study-meta"><div><span className="eyebrow">FIELD</span><p>{project.category}</p></div><div><span className="eyebrow">BUILT WITH</span><div className="tech-tags">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div></div><a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">Explore live<ArrowUpRight size={15} aria-hidden="true" /></a></aside>
        <div className="case-study-content"><section><p className="eyebrow">THE OVERVIEW</p><h2>What it’s about.</h2><p>{project.longDescription}</p></section><section><p className="eyebrow">THE OPPORTUNITY</p><h2>A problem worth solving.</h2><p>{project.challenge}</p></section><section><p className="eyebrow">THE APPROACH</p><h2>Making it useful.</h2><p>{project.approach}</p></section><section className="case-study-impact"><p className="eyebrow">WHY IT MATTERS</p><h2>{project.impact}</h2></section></div>
      </div>
      <Link href={`/projects/${nextProject.slug}`} className="next-project"><div><span className="eyebrow">UP NEXT</span><h2>{nextProject.name}</h2></div><ArrowRight size={30} strokeWidth={1.3} aria-hidden="true" /></Link>
      <ContactSection />
    </main>
  )
}
