import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { formatPostDate, getPosts } from '@/lib/blog'

export async function WritingPreview() {
  const posts = await getPosts(2)
  if (!posts?.length) return <div className="writing-fallback"><p>Notes on building products, making decisions, and the things I’m learning along the way.</p><Link href="/blog" className="text-link">Visit the journal<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
  return <div className="writing-list">{posts.map(post => <Link key={post._id} href={`/blog/${post.slug.current}`} className="writing-item">{formatPostDate(post.publishedAt) ? <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> : <span className="eyebrow">FROM THE JOURNAL</span>}<div><h3>{post.title}</h3>{post.excerpt && <p className="line-clamp-2">{post.excerpt}</p>}</div><ArrowUpRight size={19} strokeWidth={1.3} aria-hidden="true" /></Link>)}</div>
}
