'use client'
import Link from 'next/link'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="page-width inner-page" style={{ minHeight: '65vh' }}><div className="page-intro"><p className="eyebrow section-index">A BRIEF INTERRUPTION</p><h1>Let’s give that<br />another <span className="serif-italic">try.</span></h1><p>This page couldn’t load right now. Try again, or explore the rest of the site.</p><div className="hero-actions"><button type="button" className="button-primary" onClick={reset}>Try again</button><Link href="/" className="text-link">Back to the overview</Link></div></div></main>
}
