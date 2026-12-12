'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ModeToggle } from '@/components/dark-mode'

const links = [
  { href: '/', label: 'Overview' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); triggerRef.current?.focus() }
    }
    function outside(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node) && !triggerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])

  const isActive = (href: string) => href === '/' ? pathname === href : pathname.startsWith(href)

  return (
    <header className="site-header">
      <div className="page-width nav-inner">
        <Link href="/" className="brand" aria-label="Abdulrahman Gaya, home">
          <span className="brand-symbol" aria-hidden="true">ag<span>.</span></span>
          <span className="brand-name">Abdulrahman Gaya<span className="brand-caption">Founder & technologist</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(link => (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ModeToggle />
          <Link href="/contact" className="nav-contact">Let’s talk<ArrowUpRight size={14} aria-hidden="true" /></Link>
          <button ref={triggerRef} type="button" className="icon-button mobile-trigger" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div ref={menuRef} className="mobile-navigation" id="mobile-navigation">
          <nav aria-label="Mobile navigation" className="page-width">
            {[...links, { href: '/contact', label: 'Let’s talk' }].map(link => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={isActive(link.href) ? 'page' : undefined}>
                {link.label}<ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
