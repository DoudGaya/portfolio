import type { MetadataRoute } from 'next'
import { client } from '@/lib/sanity'
import { projects } from '@/lib/projects'
import { site } from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    ...['/about', '/projects', '/blog', '/contact'].map(path => ({ url: `${site.url}${path}`, changeFrequency: 'monthly' as const, priority: path === '/projects' ? 0.9 : 0.7 })),
    ...projects.map(project => ({ url: `${site.url}/projects/${project.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
  try {
    const posts = await client.fetch<Array<{ slug: string; _updatedAt: string }>>(`*[_type == "post" && defined(slug.current) && (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))] { "slug": slug.current, _updatedAt }`, {}, { next: { revalidate: 3600, tags: ['posts'] } })
    return [...entries, ...posts.map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post._updatedAt, changeFrequency: 'monthly' as const, priority: 0.6 }))]
  } catch (error) {
    console.error('Blog sitemap temporarily unavailable:', error instanceof Error ? error.message : 'Unknown CMS error')
    return entries
  }
}
