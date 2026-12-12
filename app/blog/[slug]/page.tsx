import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getPost, formatPostDate } from '@/lib/blog'
import { urlFor } from '@/lib/sanity'
import { estimateReadingTime, extractTextFromBlocks, formatReadingTime } from '@/lib/reading-time'
import { jsonLd, site, pageMetadata } from '@/lib/site'
import SocialShare from '@/components/SocialShare'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Article not found', robots: { index: false } }
  const description = post.excerpt || extractTextFromBlocks(post.body || []).slice(0, 160) || `Notes by ${site.name}: ${post.title}`
  const metadata = pageMetadata(post.title, description, `/blog/${slug}`)
  const image = post.mainImage ? urlFor(post.mainImage).width(1200).height(630).fit('crop').auto('format').url() : `${site.url}/og?${new URLSearchParams({ title: post.title, description })}`
  return {
    ...metadata,
    authors: [{ name: post.author?.name || site.name }],
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.publishedAt, modifiedTime: post._updatedAt, authors: [post.author?.name || site.name], images: [{ url: image, width: 1200, height: 630, alt: post.mainImage?.alt || post.title }] },
    twitter: { card: 'summary_large_image', title: post.title, description, images: [image], creator: '@doudgaya' },
  }
}

const components: Partial<PortableTextComponents> = {
  types: {
    image: ({ value }) => <figure className="my-8"><Image src={urlFor(value).width(1000).auto('format').url()} alt={value.alt || ''} width={1000} height={650} sizes="(max-width: 900px) 100vw, 800px" className="w-full h-auto rounded" />{value.caption && <figcaption className="text-sm text-muted-foreground mt-3">{value.caption}</figcaption>}</figure>,
    code: ({ value }) => <pre><code>{value.code}</code></pre>,
  },
  block: {
    h1: ({ children }) => <h2>{children}</h2>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === 'string' && /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value.href) ? value.href : '#'
      return <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
    },
  },
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const url = `${site.url}/blog/${slug}`
  const readingTime = estimateReadingTime(extractTextFromBlocks(post.body || []))
  const structuredData = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BlogPosting', headline: post.title, description: post.excerpt, url, datePublished: post.publishedAt, dateModified: post._updatedAt, mainEntityOfPage: url, author: { '@type': 'Person', name: post.author?.name || site.name, ...(post.author?.name && post.author.name !== site.name ? {} : { '@id': `${site.url}/#person` }) }, publisher: { '@id': `${site.url}/#person` }, ...(post.mainImage ? { image: urlFor(post.mainImage).width(1200).url() } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: site.url }, { '@type': 'ListItem', position: 2, name: 'Writing', item: `${site.url}/blog` }, { '@type': 'ListItem', position: 3, name: post.title, item: url } ] },
    ],
  }
  return (
    <main className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Link href="/blog" className="text-link back-link"><ArrowLeft size={15} aria-hidden="true" />All writing</Link>
      <article><header className="article-header"><p className="eyebrow">{post.categories?.join(' / ') || 'FROM THE JOURNAL'}</p><h1>{post.title}</h1>{post.excerpt && <p className="article-excerpt">{post.excerpt}</p>}<div className="article-meta"><span>{post.author?.name || site.name}</span>{formatPostDate(post.publishedAt) && <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>}<span>{formatReadingTime(readingTime)}</span></div>{post.mainImage && <div className="article-cover"><Image src={urlFor(post.mainImage).width(1200).height(650).fit('crop').auto('format').url()} alt={post.mainImage.alt || post.title} fill priority sizes="(max-width: 900px) 100vw, 800px" /></div>}</header>
        <div className="article-content"><PortableText value={post.body || []} components={components} /></div>
        <div className="mt-10"><SocialShare url={url} title={post.title} description={post.excerpt} /></div>
        {post.author && <footer className="article-author">{post.author.image && <Image src={urlFor(post.author.image).width(100).height(100).url()} alt={post.author.name} width={50} height={50} className="rounded-full" />}<div><h2>{post.author.name}</h2>{post.author.bio && <PortableText value={post.author.bio} />}</div></footer>}
      </article>
      <div className="article-navigation"><Link href="/blog" className="text-link"><ArrowLeft size={15} aria-hidden="true" />Back to writing</Link><Link href="/contact" className="text-link">Continue the conversation<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
    </main>
  )
}
