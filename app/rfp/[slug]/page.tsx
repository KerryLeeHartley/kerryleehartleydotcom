import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navigation from '@/components/shared/Navigation'
import MainFooter from '@/components/shared/MainFooter'
import { getRfpPage, getRfpSlugs } from '@/lib/sanity/rfp'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getRfpSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getRfpPage((await params).slug)
  return page ? { title: `${page.title} | Kerry Lee Hartley` } : {}
}

// All words on this page come from the RFP Page document in Sanity.
export default async function RfpRoute({ params }: Props) {
  const page = await getRfpPage((await params).slug)
  if (!page) notFound()

  const button =
    page.formUrl && page.formButtonLabel ? (
      <a
        href={page.formUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block w-full rounded-full bg-luxury-gold px-8 py-4 text-center text-lg font-bold text-black transition hover:brightness-105 sm:w-auto"
      >
        {page.formButtonLabel}
      </a>
    ) : null

  return (
    <div className="min-h-screen bg-white text-luxury-black">
      <Navigation />

      <header className="bg-black pb-14 pt-32">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">{page.title}</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-14 text-lg leading-relaxed">
        {page.intro && <p className="whitespace-pre-line">{page.intro}</p>}
        {button && <div className="mt-8">{button}</div>}

        {page.sections?.map((section) => (
          <section key={section._key} className="mt-12">
            {section.heading && (
              <h2 className="mb-4 border-l-4 border-luxury-gold pl-4 text-2xl font-bold leading-snug md:text-3xl">
                {section.heading}
              </h2>
            )}
            {section.body && <p className="whitespace-pre-line">{section.body}</p>}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-luxury-gold">
                {section.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.afterBullets && <p className="mt-4 whitespace-pre-line">{section.afterBullets}</p>}
          </section>
        ))}

        {(page.deadlineNote || button) && (
          <div className="mt-14 rounded-3xl bg-neutral-100 p-8">
            {page.deadlineNote && <p className="font-semibold">{page.deadlineNote}</p>}
            {button && <div className="mt-6">{button}</div>}
          </div>
        )}
      </main>

      <MainFooter />
    </div>
  )
}
