import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import type { SanityProjectImage } from './project-images'
import { urlFor } from './sanity'
import { site } from './site'

export interface ProfilePhoto {
  src: string
  alt: string
  blurDataURL?: string
}

export function resolveProfilePhoto(image: SanityProjectImage | null | undefined): ProfilePhoto | null {
  if (!image?.asset?._id) return null
  try {
    return {
      src: urlFor(image as SanityImageSource).width(384).height(384).fit('crop').auto('format').url(),
      alt: image.alt?.trim() || site.name,
      ...(image.asset.metadata?.lqip ? { blurDataURL: image.asset.metadata.lqip } : {}),
    }
  } catch {
    return null
  }
}
