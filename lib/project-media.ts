import 'server-only'
import { cache } from 'react'
import { client } from './sanity'
import { projects } from './projects'
import { projectCatalog } from './project-catalog'
import { mergeProjectMedia, type ProjectMedia } from './project-images'

const imageProjection = `{ alt, crop, hotspot, asset->{ _id, metadata { dimensions { width, height }, lqip } } }`
const projectMediaClient = client.withConfig({ useCdn: false, perspective: 'published' })

export const getProjects = cache(async () => {
  try {
    const media = await projectMediaClient.fetch<ProjectMedia[]>(
      `*[_type == "projectMedia" && _id in $documentIds] { _id, "screenshot": screenshot ${imageProjection}, "darkScreenshot": darkScreenshot ${imageProjection} }`,
      { documentIds: projectCatalog.map(project => project.mediaDocumentId) },
      { next: { revalidate: 60, tags: ['project-media'] } },
    )
    return mergeProjectMedia(projects, media)
  } catch (error) {
    console.error('Unable to load project screenshots:', error instanceof Error ? error.message : 'Unknown CMS error')
    return projects
  }
})
