import Image from 'next/image'
import Navigation from '@/components/shared/Navigation'
import MainFooter from '@/components/shared/MainFooter'
import CourseHome from '@/components/bbsk/CourseHome'
import KitSignup from '@/components/bbsk/KitSignup'
import MuseStrip from '@/components/bbsk/MuseStrip'
import { getParts, groupByChapter } from '@/lib/bbsk'
import { BBSK_KIT_URL } from '@/lib/bbsk-shared'

export const revalidate = 3600

const FAQS = [
  {
    q: 'What does it cost?',
    a: 'Nothing. The kit, the course, and the audio are free, and Notion is free too.',
  },
  {
    q: 'What do I need?',
    a: 'A free Notion account. Open the kit link, duplicate the template into your own workspace, and it is yours to run your deals on.',
  },
  {
    q: 'Is the audio included?',
    a: 'Yes. All 15 parts are right on this site, and every part comes with a written transcript, so you can read instead of listen.',
  },
  {
    q: 'Will it be updated?',
    a: 'Yes. This comes from a live business search that is still running. The course on this site is the newest version, and when the kit improves, the update is noted on this page.',
  },
]

export default async function BuyABusinessPage() {
  const chapters = groupByChapter(await getParts())

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="bbsk-hero pb-16 pt-28">
        <div className="mx-auto max-w-5xl px-6">
          <Image
            src="/bbsk-images/bbsk-01-cover-sunset-v2.png"
            alt="Free Buy a Business Starter Kit. The plain English system to find, check, and track your first business purchase."
            width={1920}
            height={1080}
            priority
            className="w-full rounded-2xl shadow-2xl"
          />
          <p className="mx-auto mt-10 max-w-3xl text-center text-2xl font-semibold leading-snug md:text-3xl">
            Buy a cash flowing business that a manager can run, at a Main Street price, with the numbers proven three ways.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href="#kit" className="bbsk-btn">
              Get the free kit
            </a>
            <a href="#lessons" className="bbsk-btn bbsk-btn-outline">
              Start the lessons
            </a>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="bbsk-eyebrow mb-3">Who it is for</p>
        <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          A first time buyer looking at a business priced roughly between $600k and $2M, who wants a business a manager can run,
          plans to use an SBA loan for part of the price, and wants a process instead of guesses.
        </p>
        <p className="mt-5 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          The lessons teach the system and live right here on this page. The kit holds the tools you work with, deal by deal:
          a buy box, a deal tracker board, worksheets, and checklists.
        </p>
      </section>

      {/* What is inside */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <Image
          src="/bbsk-images/bbsk-02-whats-inside-sunset-v3.png"
          alt="What is inside: the guide in 6 short pages, 15 short audio parts, a transcript under every part, the Deal Desk tracker board, the buy box and the 5 stage check. No jargon."
          width={1920}
          height={1440}
          className="mx-auto w-full max-w-2xl rounded-2xl shadow-xl"
        />
      </section>

      {/* The course */}
      <section id="lessons" className="mx-auto max-w-4xl scroll-mt-24 px-6 pb-16">
        <p className="bbsk-eyebrow mb-3">The free course</p>
        <h2 className="mb-3 text-4xl font-extrabold leading-tight md:text-5xl">15 short lessons. Listen or read.</h2>
        <p className="mb-8 text-xl leading-relaxed md:text-2xl">Every lesson has a written transcript right under the audio.</p>

        <Image
          src="/bbsk-images/bbsk-03-chapter-map-sunset-v3.png"
          alt="The five chapters: Start Here and the Word List, Where to Find Businesses for Sale, Money Loans and What Businesses Sell For, How to Check a Business Before You Buy, Your First 90 Days and Finding Brokers."
          width={1920}
          height={1080}
          className="mb-10 w-full rounded-2xl shadow-xl"
        />

        <CourseHome chapters={chapters}>
          {/* Chapter 5 has no lessons on purpose. It is the toolbox chapter and lives in the kit. */}
          <section className="bbsk-card p-6 md:p-8" style={{ borderColor: 'var(--bbsk-gold)', borderWidth: 2 }}>
            <p className="bbsk-eyebrow mb-1">Chapter 5: Next steps</p>
            <h3 className="mb-3 text-2xl font-extrabold md:text-3xl">Your First 90 Days and Finding Brokers</h3>
            <p className="mb-6 text-xl leading-relaxed">
              This chapter is not a lesson. It is your toolbox: the first 90 days checklist, the broker outreach play, and the
              rules for running the tracker. You will find all of it in the kit.
            </p>
            <a href={BBSK_KIT_URL} target="_blank" rel="noopener noreferrer" className="bbsk-btn">
              Open the kit
            </a>
          </section>
        </CourseHome>
      </section>

      {/* Deal Desk */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <p className="bbsk-eyebrow mb-3">The Deal Desk</p>
        <h2 className="mb-3 text-4xl font-extrabold leading-tight md:text-5xl">Run every deal on one board.</h2>
        <p className="mb-8 max-w-2xl text-xl leading-relaxed md:text-2xl">
          Every business you look at gets one row. You work deals on the board, not in your text messages and not in your head.
          It costs $0 and runs on a free Notion workspace.
        </p>
        <Image
          src="/bbsk-images/bbsk-04-tracker-sunset-v3.png"
          alt="Deal tracker board with four columns: Lead, Screened, Broker Call, and Closing. Kill reasons required. No deal sits 14 days without a next step."
          width={1920}
          height={1440}
          className="mx-auto w-full max-w-2xl rounded-2xl shadow-xl"
        />
      </section>

      {/* Honest note */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Image
            src="/bbsk-images/bbsk-05-honest-note-sunset-v2.png"
            alt="Built by a buyer, not a guru. This is the exact system I am running in my own live business search right now. Free, because the learning should be free."
            width={1080}
            height={1080}
            className="w-full rounded-2xl shadow-xl"
          />
          <div>
            <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">A straight note</h2>
            <p className="text-xl leading-relaxed md:text-2xl">
              This is education from my own search. It is not financial, legal, or tax advice.
            </p>
            <a href="#kit" className="bbsk-btn mt-7">
              Get the free kit
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 pb-20">
        <p className="bbsk-eyebrow mb-3">Questions</p>
        <h2 className="mb-8 text-4xl font-extrabold leading-tight md:text-5xl">Quick answers</h2>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <details key={item.q} className="bbsk-card group">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-xl font-bold leading-snug md:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--bbsk-night)] text-2xl leading-none text-white group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--bbsk-night)] text-2xl leading-none text-white group-open:flex"
                >
                  &minus;
                </span>
              </summary>
              <p className="border-t border-black/10 px-6 py-5 text-xl leading-relaxed md:text-2xl md:leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <MuseStrip />

      {/* Kit signup (closing call to action). The page's "Get the free kit" buttons scroll here. */}
      <section id="kit" className="bbsk-hero scroll-mt-0 px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Get the free Buy a Business Starter Kit</h2>
          <p className="mx-auto mt-5 max-w-2xl text-xl leading-relaxed md:text-2xl">
            Put in your email and the kit link comes to your inbox: the buy box, the Deal Desk tracker, worksheets, and checklists.
          </p>
          <div className="text-left text-[color:var(--bbsk-ink)]">
            <div className="bbsk-card mx-auto mt-8 max-w-xl p-6 md:p-8">
              <KitSignup />
            </div>
          </div>
        </div>
      </section>

      <MainFooter />
    </>
  )
}
