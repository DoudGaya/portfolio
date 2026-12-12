'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('copied') }
    catch { setStatus('error') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 3000)
  }
  return <div className="copy-email"><button type="button" className="text-link" onClick={copy}>{status === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}{status === 'copied' ? 'Email copied' : 'Copy email address'}</button><span className="copy-status" role="status">{status === 'error' ? 'Please select and copy the email address above.' : status === 'copied' ? 'Copied to clipboard.' : ''}</span></div>
}
