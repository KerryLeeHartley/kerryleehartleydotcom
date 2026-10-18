import { MUSE_INVITE_LINK } from '@/lib/bbsk-shared'

// Muse strip. A plain link, not a referral: no earning claim anywhere in the copy.
// If this ever becomes a personal referral link, the disclosure line must be added back
// ("This is a referral link. If you sign up with it, I earn usage credit.") and rel gets "sponsored".
// Renders nothing while MUSE_INVITE_LINK is empty.
export default function MuseStrip() {
  if (!MUSE_INVITE_LINK) return null

  return (
    <section className="mx-auto max-w-3xl px-6 pb-20" aria-label="Tool I used">
      <div className="bbsk-card flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <p className="bbsk-eyebrow mb-2">A tool I used</p>
          <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            I used Muse to build this kit and course. If you are curious about it, here is the link.
          </p>
        </div>
        <a href={MUSE_INVITE_LINK} target="_blank" rel="noopener noreferrer" className="bbsk-btn shrink-0">
          See Muse
        </a>
      </div>
    </section>
  )
}
