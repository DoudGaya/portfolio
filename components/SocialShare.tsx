'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, ArrowUpRight } from 'lucide-react'

interface SocialShareProps { url: string; title: string; description?: string }

export default function SocialShare({ url, title }: SocialShareProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const links = [
    { name: 'X', href: `https://twitter.com/intent/tweet?${new URLSearchParams({ url, text: title })}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url })}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({ u: url })}` },
  ]
  async function copy() {
    try { await navigator.clipboard.writeText(url); setStatus('copied') }
    catch { setStatus('error') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 3000)
  }
  return <div className="article-share"><span className="eyebrow">SHARE THIS STORY</span><div className="article-share-links">{links.map(link => <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`Share this article on ${link.name}`}>{link.name}<ArrowUpRight size={13} aria-hidden="true" /></a>)}<button type="button" onClick={copy} className="text-link">{status === 'copied' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}{status === 'copied' ? 'Copied' : 'Copy link'}</button></div><span role="status" className="copy-status">{status === 'error' ? 'Please copy the page address from your browser.' : status === 'copied' ? 'Article link copied.' : ''}</span></div>
}
