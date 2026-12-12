import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-section-top"><span className="eyebrow">A GOOD CONVERSATION IS A START</span><span className="contact-spark" aria-hidden="true">✳</span></div>
      <div className="contact-section-main">
        <h2 id="contact-title">Have something<br />in <span className="serif-italic">mind?</span></h2>
        <div className="contact-section-copy">
          <p>An interesting idea, a shared ambition, or just a hello.<br className="desktop-break" /> I’m always open to a thoughtful conversation.</p>
          <a href={`mailto:${site.email}`} className="contact-email">{site.email}<ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
