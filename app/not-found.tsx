import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return <main className="page-width inner-page" style={{ minHeight: '65vh' }}><div className="page-intro"><p className="eyebrow section-index">404 / A SMALL DETOUR</p><h1>Nothing here.<br />Plenty to <span className="serif-italic">explore.</span></h1><p>The page you’re looking for may have moved. Let’s get you somewhere useful.</p><div className="hero-actions"><Link href="/" className="button-primary"><ArrowLeft size={16} aria-hidden="true" />Back to the overview</Link><Link href="/projects" className="text-link">Explore projects<ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></main>
}
