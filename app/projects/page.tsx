import { ProjectExplorer } from '@/components/ProjectExplorer'
import { ContactSection } from '@/components/ContactSection'
import { getProjects } from '@/lib/project-media'
import { jsonLd, pageMetadata, site } from '@/lib/site'

export const metadata = pageMetadata('Projects', 'Explore projects by Abdulrahman Dauda Gaya: Nillar, Stablebricks, Jigawa ICT, MetroHuts, NPM-Packager AI, and CCSA Cosmopolitan. Software built for practical impact.', '/projects')

export const revalidate = 60

export default async function ProjectsPage() {
  const projects = await getProjects()
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'Projects by Abdulrahman Dauda Gaya', url: `${site.url}/projects`,
    mainEntity: { '@type': 'ItemList', itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, url: `${site.url}/projects/${project.slug}`, name: project.name })) },
  }
  return (
    <main className="page-width inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <header className="page-intro"><p className="eyebrow section-index">A COLLECTION OF THINGS I’VE BUILT</p><h1>From an idea.<br />Into the <span className="serif-italic">world.</span></h1><p>Software, companies, and digital platforms across a few different fields.<br className="desktop-break" /> Each one starts with a real problem and a reason to build.</p></header>
      <section aria-labelledby="collection-title"><h2 id="collection-title" className="sr-only">Browse the project collection</h2><ProjectExplorer projects={projects} /></section>
      <ContactSection />
    </main>
  )
}
