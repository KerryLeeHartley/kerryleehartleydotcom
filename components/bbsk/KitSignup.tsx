'use client'

import { useState } from 'react'
import { EMAIL_FORM_ENDPOINT } from '@/lib/bbsk-shared'

type Status = 'idle' | 'sending' | 'done' | 'preview' | 'error'

// Kit signup. The "Get the free kit" buttons on the page scroll here (id="kit").
// Until EMAIL_FORM_ENDPOINT is set (Resend setup), submitting only shows a preview notice.
export default function KitSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!EMAIL_FORM_ENDPOINT) {
      setStatus('preview')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(EMAIL_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'buy-a-business' }),
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 max-w-xl" noValidate={false}>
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
      <p className="mt-4 text-lg" role="status">
        {status === 'done' && 'Check your email. The kit link is on its way.'}
        {status === 'error' && 'Something went wrong. Please try again in a minute.'}
        {status === 'preview' && 'Preview only: the signup is not connected yet, so nothing was sent.'}
      </p>
    </form>
  )
}
