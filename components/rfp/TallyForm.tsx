'use client'

import Script from 'next/script'

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void }
  }
}

// Tally's script reads data-tally-src and resizes the frame to fit the form.
export default function TallyForm({ src, title }: { src: string; title: string }) {
  return (
    <>
      <iframe data-tally-src={src} title={title} loading="lazy" width="100%" height="700" frameBorder={0} className="w-full" />
      <Script src="https://tally.so/widgets/embed.js" onReady={() => window.Tally?.loadEmbeds()} />
    </>
  )
}
