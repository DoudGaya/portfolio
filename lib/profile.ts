import 'server-only'
import { cache } from 'react'
import { client } from './sanity'
import { resolveProfilePhoto } from './profile-image'
import type { SanityProjectImage } from './project-images'

const profileClient = client.withConfig({ useCdn: false, perspective: 'published' })

export const getProfilePhoto = cache(async () => {
  try {
    const photo = await profileClient.fetch<SanityProjectImage | null>(
      `*[_type == "profile" && _id == "profile"][0].photo { alt, crop, hotspot, asset->{ _id, metadata { lqip } } }`,
      {},
      { next: { revalidate: 60, tags: ['profile'] } },
    )
    return resolveProfilePhoto(photo)
  } catch (error) {
    console.error('Unable to load profile photo:', error instanceof Error ? error.message : 'Unknown CMS error')
    return null
  }
})
