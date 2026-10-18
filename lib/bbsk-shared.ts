// Types, constants and small helpers shared by server and client pieces of the BBSK course.

// Where the free kit lives (Notion). Used by the Chapter 5 "Open the kit" card.
export const BBSK_KIT_URL =
  'https://dune-foxglove-be6.notion.site/Buy-a-Business-Starter-Kit-3fd51ec6a27381648c99fd2298a0c481'

// Where the kit signup form posts. Saves the email to Supabase (table bbsk_signups).
// Override with NEXT_PUBLIC_EMAIL_FORM_ENDPOINT when the Resend kit email is added.
export const EMAIL_FORM_ENDPOINT = process.env.NEXT_PUBLIC_EMAIL_FORM_ENDPOINT || '/api/bbsk-signup'

// Plain Muse link (no referral code, so the page makes no earning claim). Empty string hides the Muse strip.
export const MUSE_INVITE_LINK = 'https://muse.ai/join'

export interface BbskSpan {
  _key: string
  text: string
  marks?: string[]
}

export interface BbskBlock {
  _key: string
  children: BbskSpan[]
}

export interface BbskPart {
  partNumber: number
  title: string
  chapter: string
  durationSeconds: number | null
  audioUrl: string | null
  transcript?: BbskBlock[]
}

export interface BbskChapter {
  number: number
  title: string
  parts: BbskPart[]
}

// 131 -> "2:11"
export function formatClock(totalSeconds: number | null | undefined): string {
  if (!totalSeconds || !Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00'
  const s = Math.round(totalSeconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// 1560 -> "26 min"
export function formatMinutes(totalSeconds: number): string {
  return `${Math.max(1, Math.round(totalSeconds / 60))} min`
}

export const lessonHref = (n: number) => `/buy-a-business/lesson/${n}`
