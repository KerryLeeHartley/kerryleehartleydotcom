'use client'

import { useState } from 'react'
import { BBSK_KIT_URL, EMAIL_FORM_ENDPOINT } from '@/lib/bbsk-shared'

type Status = 'idle' | 'sending' | 'done' | 'error'

// Kit signup. The "Get the free kit" buttons on the page scroll here (id="kit").
// The email is saved to Supabase through /api/bbsk-signup. Until the Resend kit email
// is set up, the visitor gets the kit link on screen right after signing up.
export default function KitSignup() {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // honeypot, stays empty for real people
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [kitUrl, setKitUrl] = useState(BBSK_KIT_URL)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch(EMAIL_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company, source: 'buy-a-business' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus('error')
        setMessage(data?.error || 'Something went wrong. Please try again in a minute.')
        return
      }
      if (data?.kitUrl) setKitUrl(data.kitUrl)
      setStatus('done')
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'kit_signup', { event_category: 'Conversion', event_label: 'Buy a Business Starter Kit' })
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again in a minute.')
    }
  }

  if (status === 'done') {
    return (
      <div className="mx-auto max-w-xl text-center" role="status">
        <p className="text-2xl font-extrabold">You are in.</p>
        <p className="mt-2 text-xl leading-relaxed">Your kit is ready. Open it, then duplicate it into your own Notion.</p>
        <a href={kitUrl} target="_blank" rel="noopener noreferrer" className="bbsk-btn mt-6">
          Open the kit
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl">
      <label htmlFor="bbsk-email" className="mb-2 block text-lg font-semibold">
        Your email
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="bbsk-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-h-[3.75rem] flex-1 rounded-full border-2 border-black/20 bg-white px-6 text-xl text-[color:var(--bbsk-ink)] focus:border-[color:var(--bbsk-coral)] focus:outline-none"
        />
        <button type="submit" disabled={status === 'sending'} className="bbsk-btn">
          {status === 'sending' ? 'Sending...' : 'Get the free kit'}
        </button>
      </div>
      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}>
        <label htmlFor="bbsk-company">Company</label>
        <input id="bbsk-company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <p className="mt-4 text-lg" role="status">
        {status === 'error' && message}
      </p>
    </form>
  )
}
