import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navigation from '@/components/shared/Navigation'
import MainFooter from '@/components/shared/MainFooter'
import CourseSidebar from '@/components/bbsk/CourseSidebar'
import LessonPlayer from '@/components/bbsk/LessonPlayer'
import { getPart, getParts, groupByChapter } from '@/lib/bbsk'
import { BBSK_KIT_URL } from '@/lib/bbsk-shared'

export const revalidate = 3600

export async function generateStaticParams() {
  const parts = await getParts()
  return parts.map((p) => ({ n: String(p.partNumber) }))
}

export default async function LessonPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  const num = Number(n)
  if (!Number.isInteger(num)) notFound()

  const [part, allParts] = await Promise.all([getPart(num), getParts()])
  if (!part) notFound()

  const chapters = groupByChapter(allParts)
  const prev = allParts.find((p) => p.partNumber === num - 1)
  const next = allParts.find((p) => p.partNumber === num + 1)

  return (
    <>
      <Navigation />

      <div className="bbsk-hero pb-12 pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <Link href="/buy-a-business#lessons" className="text-lg font-medium text-white/85 hover:text-white">
            ← All lessons
          </Link>
          <p className="mb-2 mt-5 text-base font-bold uppercase tracking-[0.18em] text-[color:var(--bbsk-gold)]">
            Part {part.partNumber} of {allParts.length}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{part.title}</h1>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-32 pt-8">
        <div className="lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-10">
          <CourseSidebar chapters={chapters} current={part.partNumber} />

          <main className="min-w-0">
            <LessonPlayer
              partNumber={part.partNumber}
              title={part.title}
              chapter={part.chapter}
              audioUrl={part.audioUrl}
              durationSeconds={part.durationSeconds}
              prev={prev ? { partNumber: prev.partNumber, title: prev.title } : null}
              next={next ? { partNumber: next.partNumber, title: next.title } : null}
            />

            <article className="bbsk-card mt-10 p-6 md:p-10" aria-labelledby="transcript-heading">
              <h2 id="transcript-heading" className="bbsk-eyebrow mb-6">
                Transcript
              </h2>
              <div className="max-w-[68ch] space-y-7 text-xl leading-[1.85]">
                {(part.transcript ?? []).map((block) => (
                  <p key={block._key}>
                    {block.children.map((span) => {
                      const marks = span.marks ?? []
                      let node: React.ReactNode = span.text
                      if (marks.includes('strong')) node = <strong>{node}</strong>
                      if (marks.includes('em')) node = <em>{node}</em>
                      return <span key={span._key}>{node}</span>
                    })}
                  </p>
                ))}
              </div>
            </article>

            <div className="bbsk-card mt-10 p-8 text-center">
              <p className="mb-5 text-xl md:text-2xl">Ready to work your own deals? The tools are in the free kit.</p>
              <a href="/buy-a-business#kit" className="bbsk-btn">
                Get the free kit
              </a>
              <p className="mt-4 text-base">
                <a href={BBSK_KIT_URL} target="_blank" rel="noopener noreferrer" className="bbsk-link">
                  Already have it? Open the kit
                </a>
              </p>
            </div>
          </main>
        </div>
      </div>

      <MainFooter />
    </>
  )
}
