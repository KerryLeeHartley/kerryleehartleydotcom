import type { Metadata } from 'next'
import './bbsk-theme.css'

export const metadata: Metadata = {
  title: 'Free Buy a Business Starter Kit | Kerry Lee Hartley',
  description:
    'The plain English system to find, check, and track your first business purchase. A free course with 15 short audio lessons and written transcripts, plus a deal tracker kit.',
}

export default function BbskLayout({ children }: { children: React.ReactNode }) {
  return <div className="bbsk min-h-screen">{children}</div>
}
