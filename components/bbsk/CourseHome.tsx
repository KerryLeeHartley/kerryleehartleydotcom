'use client'

import Link from 'next/link'
import { Check, Headphones } from 'lucide-react'
import { useProgress } from '@/lib/bbsk-progress'
import { formatClock, formatMinutes, lessonHref, type BbskChapter } from '@/lib/bbsk-shared'

// Course dashboard: progress header plus one card per chapter. Chapter 5 is passed in as children.
export default function CourseHome({ chapters, children }: { chapters: BbskChapter[]; children?: React.ReactNode }) {
  const { done, ready, isDone } = useProgress()
  const all = chapters.flatMap((c) => c.parts)
  const total = all.length
  const doneCount = all.filter((p) => done.includes(p.partNumber)).length
  const next = all.find((p) => !done.includes(p.partNumber))
  const pct = total ? Math.round((doneCount / total) * 100) : 0

  const continueLabel = !ready || doneCount === 0 ? 'Start lesson 1' : next ? `Continue where you left off` : 'Review from lesson 1'
  const continueTarget = ready && next ? next : all[0]

  return (
    <div>
      {/* Progress header */}
      <div className="bbsk-card mb-8 p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="bbsk-eyebrow mb-1">Your progress</p>
            <p className="text-2xl font-extrabold md:text-3xl">
              {ready ? doneCount : 0} of {total} lessons complete
            </p>
          </div>
          {continueTarget && (
            <Link href={lessonHref(continueTarget.partNumber)} className="bbsk-btn">
              {continueLabel}
            </Link>
          )}
        </div>
        <div
          className="mt-5 h-4 w-full overflow-hidden rounded-full bg-black/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={ready ? doneCount : 0}
          aria-label="Course progress"
        >
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${ready ? pct : 0}%`, background: 'linear-gradient(90deg, var(--bbsk-orange), var(--bbsk-coral))' }}
          />
        </div>
        {ready && doneCount === total && total > 0 && (
          <p className="mt-4 text-xl font-semibold">You finished all {total} lessons. Next stop: the kit.</p>
        )}
      </div>

      {/* Modules */}
      <div className="space-y-6">
        {chapters.map((chapter) => {
          const seconds = chapter.parts.reduce((sum, p) => sum + (p.durationSeconds ?? 0), 0)
          const doneInChapter = chapter.parts.filter((p) => done.includes(p.partNumber)).length
          return (
            <section key={chapter.title} className="bbsk-card overflow-hidden">
              <header className="bbsk-hero px-6 py-5 md:px-8">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[color:var(--bbsk-gold)]">Chapter {chapter.number}</p>
                <h3 className="mt-1 text-2xl font-extrabold leading-snug md:text-3xl">{chapter.title}</h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg text-white/90">
                  <span className="inline-flex items-center gap-2">
                    <Headphones className="h-5 w-5" aria-hidden />
                    {chapter.parts.length} {chapter.parts.length === 1 ? 'lesson' : 'lessons'}
                  </span>
                  <span>{formatMinutes(seconds)} of listening</span>
                  {ready && doneInChapter > 0 && <span>{doneInChapter} done</span>}
                </p>
              </header>
              <ol className="divide-y divide-black/10">
                {chapter.parts.map((part) => {
                  const complete = ready && isDone(part.partNumber)
                  return (
                    <li key={part.partNumber}>
                      <Link
                        href={lessonHref(part.partNumber)}
                        className="flex items-center gap-4 px-6 py-5 text-xl transition-colors hover:bg-orange-50 md:px-8"
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                            complete ? 'bg-green-600 text-white' : 'bg-[color:var(--bbsk-night)] text-white'
                          }`}
                          aria-label={complete ? `Lesson ${part.partNumber}, complete` : `Lesson ${part.partNumber}`}
                        >
                          {complete ? <Check className="h-6 w-6" aria-hidden /> : part.partNumber}
                        </span>
                        <span className="min-w-0 flex-1 font-semibold leading-snug">{part.title}</span>
                        <span className="shrink-0 text-lg tabular-nums text-black/60">{formatClock(part.durationSeconds)}</span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
        {children}
      </div>
    </div>
  )
}
