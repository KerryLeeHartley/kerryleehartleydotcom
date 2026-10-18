import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { BBSK_KIT_URL } from '@/lib/bbsk-shared'

// Saves a kit signup email to Supabase (table: bbsk_signups, see supabase-bbsk-signups.sql).
// The public key can only INSERT into that table, so nobody can read the list through this route.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(request: Request) {
  let body: { email?: unknown; source?: unknown; company?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Hidden "company" field: real people leave it empty, simple bots fill it in.
  // Pretend it worked so bots do not learn anything.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true, kitUrl: BBSK_KIT_URL })
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  const source = typeof body.source === 'string' ? body.source.slice(0, 60) : 'buy-a-business'

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  const { error } = await supabase.from('bbsk_signups').insert([{ email, source }])

  // 23505 = this email is already on the list. That is fine, they still get the kit.
  // Any other failure (table missing, database down) is logged, and the visitor still gets the kit.
  // A visitor should never be blocked from a free kit because of a database problem.
  let saved = true
  if (error && error.code !== '23505') {
    saved = false
    console.error('bbsk-signup insert failed:', error.code, error.message)
  }

  return NextResponse.json({ ok: true, saved, kitUrl: BBSK_KIT_URL })
}
