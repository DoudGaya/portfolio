import { ArrowUpRight, Globe2, Mail } from 'lucide-react'
import { CopyEmail } from '@/components/CopyEmail'
import { jsonLd, pageMetadata, site } from '@/lib/site'

export const metadata = pageMetadata('Contact', 'Get in touch with Abdulrahman Dauda Gaya for conversations about products, partnerships, technology, and ideas. Based in Jigawa, Nigeria.', '/contact')

export default function ContactPage() {
  return (
    <main className="page-width inner-page contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'ContactPage', url: `${site.url}/contact`, name: `Contact ${site.name}`, mainEntity: { '@id': `${site.url}/#person` } }) }} />
      <header className="page-intro"><p className="eyebrow section-index">LET’S START A CONVERSATION</p><h1>Good things start<br />with a <span className="serif-italic">hello.</span></h1><p>A product idea, a potential partnership, or something you think<br className="desktop-break" /> we should talk about. I’d like to hear it.</p></header>
      <div className="contact-page-grid"><section className="contact-main-card" aria-labelledby="email-title"><Mail size={25} strokeWidth={1.3} aria-hidden="true" /><p className="eyebrow">THE BEST WAY TO REACH ME</p><h2 id="email-title"><a href={`mailto:${site.email}`}>{site.email}<ArrowUpRight size={25} aria-hidden="true" /></a></h2><p>A little context goes a long way. Tell me about yourself,<br className="desktop-break" /> what you’re thinking, and how I might be part of it.</p><CopyEmail email={site.email} /></section><aside className="contact-details"><div><Globe2 size={19} strokeWidth={1.4} aria-hidden="true" /><h2>Based in Nigeria.<br />Connected to the world.</h2><p>Jigawa, Nigeria<br />West Africa Time · UTC+1</p></div><div><span className="eyebrow">ELSEWHERE ON THE INTERNET</span><div className="contact-socials">{site.socials.map(social => <a href={social.url} target="_blank" rel="noopener noreferrer" key={social.name}>{social.name}<ArrowUpRight size={17} aria-hidden="true" /></a>)}</div></div></aside></div>
      <p className="contact-note">For Nillar products and business enquiries, you can also <a href="https://nillar.com" target="_blank" rel="noopener noreferrer" className="text-link">visit Nillar<ArrowUpRight size={14} aria-hidden="true" /></a>.</p>
    </main>
  )
}
