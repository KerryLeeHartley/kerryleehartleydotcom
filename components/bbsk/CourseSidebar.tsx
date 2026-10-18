'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import { useProgress } from '@/lib/bbsk-progress'
import { formatClock, lessonHref, type BbskChapter } from '@/lib/bbsk-shared'

function Contents({ chapters, current }: { chapters: BbskChapter[]; current: number }) {
  const { ready, isDone } = useProgress()
  return (
    <nav aria-label="Course contents" className="space-y-5">
      {chapters.map((chapter) => (
        <div key={chapter.title}>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[color:var(--bbsk-coral)]">
            Chapter {chapter.number}: {chapter.title}
          </p>
          <ol className="space-y-1">
            {chapter.parts.map((part) => {
              const active = part.partNumber === current
              const complete = ready && isDone(part.partNumber)
              return (
                <li key={part.partNumber}>
                  <Link
                    href={lessonHref(part.partNumber)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-lg leading-snug transition-colors ${
                      active ? 'bg-[color:var(--bbsk-night)] font-bold text-white' : 'hover:bg-orange-50'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        complete ? 'bg-green-600 text-white' : active ? 'bg-white text-[color:var(--bbsk-night)]' : 'bg-black/10'
                      }`}
                    >
                      {complete ? <Check className="h-4 w-4" aria-hidden /> : part.partNumber}
                    </span>
                    <span className="min-w-0 flex-1">{part.title}</span>
                    <span className={`shrink-0 text-sm tabular-nums ${active ? 'text-white/80' : 'text-black/50'}`}>
                      {formatClock(part.durationSeconds)}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </nav>
  )
}

// Wide screens: sticky sidebar. Phones: a "Course contents" dropdown above the player.
export default function CourseSidebar({ chapters, current }: { chapters: BbskChapter[]; current: number }) {
  const currentTitle = chapters.flatMap((c) => c.parts).find((p) => p.partNumber === current)?.title

  return (
    <>
      <details className="bbsk-card mb-6 lg:hidden">
        <summary className="cursor-pointer list-none px-5 py-4 text-xl font-bold">
          Course contents
          <span className="mt-1 block text-base font-medium text-black/60">Now: Part {current}, {currentTitle}</span>
        </summary>
        <div className="border-t border-black/10 p-4">
          <Contents chapters={chapters} current={current} />
        </div>
      </details>

      <aside className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
        <div className="bbsk-card p-5">
          <h2 className="mb-4 text-xl font-extrabold">Course contents</h2>
          <Contents chapters={chapters} current={current} />
        </div>
      </aside>
    </>
  )
}
