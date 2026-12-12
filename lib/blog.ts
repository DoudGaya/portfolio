import { cache } from 'react'
import type { PortableTextBlock } from '@portabletext/types'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { client } from '@/lib/sanity'

export type BlogImage = SanityImageSource & { alt?: string; caption?: string }
export interface BlogPost {
  _id: string
  _updatedAt: string
  title: string
  slug: { current: string }
  excerpt?: string
  mainImage?: BlogImage
  publishedAt?: string
  categories?: string[]
  body?: PortableTextBlock[]
  author?: { name: string; image?: BlogImage; bio?: PortableTextBlock[] }
}

const publishedFilter = `_type == "post" && defined(slug.current) && (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))`
const projection = `{ _id, _updatedAt, title, slug, excerpt, mainImage, publishedAt, body,
  categories, "referencedCategories": categories[]->title, author->{name, image, bio} }`

type RawPost = Omit<BlogPost, 'categories'> & {
  categories?: Array<string | { _ref: string }>
  referencedCategories?: Array<string | null>
}

// The two existing Studio schemas use either strings or references for categories.
function normalizePost(post: RawPost): BlogPost {
  return { ...post, categories: [...(post.categories || []).filter((item): item is string => typeof item === 'string'), ...(post.referencedCategories || []).filter((item): item is string => typeof item === 'string')] }
}

export const getPosts = cache(async (limit = 100): Promise<BlogPost[] | null> => {
  const count = Math.min(Math.max(Math.floor(limit), 1), 100)
  try {
    const posts = await client.fetch<RawPost[]>(`*[${publishedFilter}] | order(publishedAt desc, _createdAt desc)[0...${count}] ${projection}`, {}, { next: { revalidate: 300, tags: ['posts'] } })
    return posts.map(normalizePost)
  } catch (error) {
    console.error('Unable to load published writing:', error instanceof Error ? error.message : 'Unknown CMS error')
    return null
  }
})

export const getPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const post = await client.fetch<RawPost | null>(`*[${publishedFilter} && slug.current == $slug][0] ${projection}`, { slug }, { next: { revalidate: 300, tags: ['posts', `post:${slug}`] } })
  return post ? normalizePost(post) : null
})

export function formatPostDate(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return null
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' }).format(new Date(value))
}
