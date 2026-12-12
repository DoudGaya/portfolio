import type { Project, ProjectScreenshot } from './projects'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { projectCatalog } from './project-catalog'
import { urlFor } from './sanity'

export interface SanityProjectImage {
  asset?: {
    _id: string
    metadata?: {
      dimensions?: { width: number; height: number }
      lqip?: string
    }
  }
  alt?: string
  crop?: { left: number; right: number; top: number; bottom: number }
  hotspot?: { x: number; y: number; width: number; height: number }
}

export interface ProjectMedia {
  _id: string
  screenshot?: SanityProjectImage
  darkScreenshot?: SanityProjectImage
}

function resolveScreenshot(image: SanityProjectImage | undefined, fallbackAlt: string): ProjectScreenshot | undefined {
  const dimensions = image?.asset?.metadata?.dimensions
  if (!image?.asset?._id || !dimensions) return undefined
  const croppedWidth = dimensions.width * (1 - (image.crop?.left || 0) - (image.crop?.right || 0))
  const croppedHeight = dimensions.height * (1 - (image.crop?.top || 0) - (image.crop?.bottom || 0))
  if (!Number.isFinite(croppedWidth) || !Number.isFinite(croppedHeight) || croppedWidth <= 0 || croppedHeight <= 0) return undefined
  const width = Math.max(1, Math.min(1800, Math.round(croppedWidth)))
  const height = Math.max(1, Math.round(croppedHeight * width / croppedWidth))
  try {
    return {
      src: urlFor(image as SanityImageSource).width(width).fit('max').auto('format').url(),
      alt: image.alt?.trim() || fallbackAlt,
      width,
      height,
      ...(image.asset.metadata?.lqip ? { blurDataURL: image.asset.metadata.lqip } : {}),
    }
  } catch {
    // Missing or invalid image references must not remove the existing project preview.
    return undefined
  }
}

export function mergeProjectMedia(projects: Project[], media: ProjectMedia[]): Project[] {
  const byId = new Map(media.map(document => [document._id, document]))
  return projects.map(project => {
    const settings = projectCatalog.find(entry => entry.slug === project.slug)
    const document = settings ? byId.get(settings.mediaDocumentId) : undefined
    const screenshot = resolveScreenshot(document?.screenshot, project.imageAlt)
    if (!screenshot) return project
    const darkScreenshot = resolveScreenshot(document?.darkScreenshot, screenshot.alt)
    return { ...project, screenshot, ...(darkScreenshot ? { darkScreenshot } : {}) }
  })
}
