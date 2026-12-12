import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Globe2 } from 'lucide-react'
import { ContactSection } from '@/components/ContactSection'
import { pageMetadata, site, jsonLd } from '@/lib/site'
import { getProfilePhoto } from '@/lib/profile'
import avatar from '@/public/download.jpeg'

export const metadata = pageMetadata('About', 'Get to know Abdulrahman Dauda Gaya, a Nigerian founder and technologist, CTO at Jigawa State ICT & Digital Economy, and builder of useful digital products.', '/about')

export const revalidate = 60

export default async function AboutPage() {
  const photo = await getProfilePhoto()
  return (
    <main className="page-width inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${site.url}/about`, mainEntity: { '@id': `${site.url}/#person`, ...(photo ? { image: photo.src } : {}) } }) }} />
      <header className="page-intro about-intro"><p className="eyebrow section-index">A LITTLE ABOUT ME</p><h1>Curious by nature.<br />A builder by <span className="serif-italic">choice.</span></h1><p>I’m Abdulrahman Dauda Gaya. I build products, connect ideas,<br className="desktop-break" /> and care about what happens after the software ships.</p></header>
      <div className="about-story-layout">
        <aside className="profile-card"><Image src={photo?.src || avatar} alt={photo?.alt || 'Abdulrahman’s illustrated avatar'} width={96} height={96} sizes="96px" className={`profile-avatar${photo ? '' : ' profile-avatar-fallback'}`} placeholder={photo?.blurDataURL ? 'blur' : 'empty'} blurDataURL={photo?.blurDataURL} /><h2>Abdulrahman Gaya</h2><p>Founder & technologist</p><span className="profile-location"><Globe2 size={14} aria-hidden="true" />Jigawa, Nigeria · UTC+1</span><div className="profile-socials">{site.socials.map(social => <a href={social.url} target="_blank" rel="noopener noreferrer" key={social.name}>{social.name}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div></aside>
        <div className="about-story"><p className="lead-copy">I’m drawn to the point where an idea becomes something real: a product someone relies on, a simpler process, or a new way to access an opportunity.</p><p>My background is in software development. Over time, that has grown into a wider interest in building companies, shaping products, and connecting technology to the problems it should solve.</p><p>I work across payments and business software, real estate, developer tools, and public sector technology. The industries change, but the questions stay familiar: Who is this for? What makes it useful? How do we make it work in practice?</p><p>At Jigawa State ICT & Digital Economy, I serve as Chief Technology Officer, working on technology strategy and digital public services. Alongside that, my portfolio includes Nillar, Stablebricks, MetroHuts, NPM-Packager AI, and CCSA Cosmopolitan.</p><p>This site is a place to share that work, the thinking behind it, and what I’m learning along the way.</p><div className="signature">Abdulrahman Gaya</div></div>
      </div>
      <section className="section-space experience-section" aria-labelledby="experience-title"><div className="section-heading"><div><p className="eyebrow section-index">WHERE I PUT MY ENERGY</p><h2>Different contexts.<br />The same <span className="serif-italic">curiosity.</span></h2></div></div><div className="experience-list">
        <article><span className="eyebrow">PUBLIC TECHNOLOGY</span><div><h3>Chief Technology Officer</h3><a href="https://ict.jg.gov.ng/" target="_blank" rel="noopener noreferrer" className="text-link">Jigawa State ICT & Digital Economy<ArrowUpRight size={14} aria-hidden="true" /></a><p>Technology strategy, government platforms, and digital services that help connect institutions with the people they serve.</p></div></article>
        <article><span className="eyebrow">COMPANY & PRODUCT BUILDING</span><div><h3>Software with a purpose</h3><Link href="/projects/nillar" className="text-link">Nillar<ArrowUpRight size={14} aria-hidden="true" /></Link><p>Connected software and payment solutions, business automation, identity, messaging, and practical learning.</p></div></article>
        <article><span className="eyebrow">HANDS-ON BUILDING</span><div><h3>From the first idea to the details</h3><Link href="/projects" className="text-link">Explore the project collection<ArrowUpRight size={14} aria-hidden="true" /></Link><p>Building across property platforms, developer tools, and research. Product thinking and engineering stay closely connected in my work.</p></div></article>
      </div></section>
      <section className="about-principles"><p className="eyebrow">HOW I THINK ABOUT THE WORK</p><p className="principles-statement">The best thing we can build is something that makes someone’s day, work, or opportunity a little better.</p><p>Start with people. Make it useful. Keep learning.</p></section>
      <ContactSection />
    </main>
  )
}
