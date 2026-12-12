import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getPosts, formatPostDate } from '@/lib/blog'
import { urlFor } from '@/lib/sanity'
import { estimateReadingTime, extractTextFromBlocks, formatReadingTime } from '@/lib/reading-time'
import { pageMetadata } from '@/lib/site'
import { ContactSection } from '@/components/ContactSection'

export const revalidate = 300
export const metadata = pageMetadata('Writing', 'Notes by Abdulrahman Dauda Gaya on building products, software, entrepreneurship, and technology that makes a practical difference.', '/blog')

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <main className="page-width inner-page">
      <header className="page-intro"><p className="eyebrow section-index">NOTES ALONG THE WAY</p><h1>A few things<br />on my <span className="serif-italic">mind.</span></h1><p>Thoughts on building products, working with technology,<br className="desktop-break" /> and what I’m learning in the process.</p></header>
      {posts?.length ? <div className="blog-grid">{posts.map(post => <article key={post._id} className="blog-card"><Link href={`/blog/${post.slug.current}`}>
        {post.mainImage && <div className="blog-card-image"><Image src={urlFor(post.mainImage).width(900).height(500).fit('crop').auto('format').url()} alt={post.mainImage.alt || post.title} fill sizes="(max-width: 640px) 100vw, 540px" /></div>}
        <div className="blog-card-meta">{formatPostDate(post.publishedAt) && <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>}<span>{formatReadingTime(estimateReadingTime(extractTextFromBlocks(post.body || [])))}</span>{post.categories?.[0] && <span>{post.categories[0]}</span>}</div>
        <h2>{post.title}</h2>{post.excerpt && <p>{post.excerpt}</p>}<span className="text-link">Read the story<ArrowUpRight size={16} aria-hidden="true" /></span>
      </Link></article>)}</div> : <div className="blog-empty"><h2>{posts === null ? 'The journal is taking a moment.' : 'More thoughts to come.'}</h2><p>{posts === null ? 'I couldn’t load the latest writing right now. Please check back shortly. In the meantime, there’s plenty to explore in the project collection.' : 'This is where I share notes from the work: ideas, decisions, and lessons along the way. Until the next post, take a look at what I’ve been building.'}</p><Link href="/projects" className="text-link">Explore my projects<ArrowUpRight size={16} aria-hidden="true" /></Link></div>}
      <ContactSection />
    </main>
  )
}
