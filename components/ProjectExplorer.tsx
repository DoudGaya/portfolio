'use client'

import { useState } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import type { Project } from '@/lib/projects'

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState('All projects')
  const categories = ['All projects', ...Array.from(new Set(projects.map(project => project.category)))]
  const filtered = category === 'All projects' ? projects : projects.filter(project => project.category === category)
  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by field">
        {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}{item === 'All projects' && <span>{String(projects.length).padStart(2, '0')}</span>}</button>)}
      </div>
      <p className="sr-only" role="status" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}{category !== 'All projects' ? ` in ${category}` : ''}.</p>
      <div className="projects-grid explorer-grid">{filtered.map(project => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />)}</div>
    </>
  )
}
