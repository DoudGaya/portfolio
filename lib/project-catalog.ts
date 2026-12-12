// One Studio-controlled screenshot configuration for each existing project.
export const projectCatalog = [
  { slug: 'nillar', name: 'Nillar', mediaDocumentId: 'project-media-nillar' },
  { slug: 'stablebricks', name: 'Stablebricks', mediaDocumentId: 'project-media-stablebricks' },
  { slug: 'jigawa-ict', name: 'Jigawa ICT & Digital Economy', mediaDocumentId: 'project-media-jigawa-ict' },
  { slug: 'metrohuts', name: 'MetroHuts', mediaDocumentId: 'project-media-metrohuts' },
  { slug: 'npm-packager', name: 'NPM-Packager AI', mediaDocumentId: 'project-media-npm-packager' },
  { slug: 'ccsa-cosmopolitan', name: 'CCSA Cosmopolitan', mediaDocumentId: 'project-media-ccsa-cosmopolitan' },
] as const

export type ProjectSlug = typeof projectCatalog[number]['slug']
