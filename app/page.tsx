import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/projects'
import { pageMetadata, site } from '@/lib/site'

export const metadata: Metadata = {
  ...pageMetadata('Founder & Technologist', 'Meet Abdulrahman Dauda Gaya: founder, builder, and CTO working across software, payments, real estate, and digital public services in Nigeria.', '/'),
  title: { absolute: 'Abdulrahman Dauda Gaya — Founder & Technologist' },
}

export default function Home() {
  return (
    <main className="page-width minimal-home">
      <header className="minimal-intro">
        <p className="eyebrow">FOUNDER & TECHNOLOGIST</p>
        <h1>Abdulrahman Gaya.</h1>
        <p className="minimal-bio">
          I build software, companies, and digital public services.
          Based in Nigeria, with a focus on making technology useful.
        </p>
        <Link href="/about" className="text-link">More about me<ArrowUpRight size={14} aria-hidden="true" /></Link>
      </header>

      <section id="projects" className="minimal-work" aria-labelledby="selected-work-title">
        <div className="minimal-section-heading">
          <h2 id="selected-work-title">Selected work</h2>
          <Link href="/projects" className="text-link">View all projects<ArrowUpRight size={13} aria-hidden="true" /></Link>
        </div>
        <ul className="minimal-projects">
          {projects.filter(project => project.featured).map(project => (
            <li key={project.id}>
              <Link href={`/projects/${project.slug}`}>
                <span className="minimal-project-name">{project.name}</span>
                <span className="minimal-project-field">{project.category}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div id="contact" className="minimal-contact">
        <span>For ideas, partnerships, or a hello.</span>
        <a href={`mailto:${site.email}`} className="text-link">Get in touch<ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </main>
  )
}
