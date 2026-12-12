import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div>
          <Link href="/" className="footer-name">Abdulrahman Gaya<span className="muted">.</span></Link>
          <p>Thoughtfully built. Always evolving.</p>
        </div>
        <div className="footer-links">
          {site.socials.map(social => (
            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
              {social.name}<ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
          <a href={`mailto:${site.email}`}>Email<ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()} Abdulrahman Gaya</span>
      </div>
    </footer>
  )
}
