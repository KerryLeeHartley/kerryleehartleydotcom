// Turns a Tally share link (tally.so/r/ID) into its embed address. Returns null for any other link.
export function tallyEmbedUrl(formUrl: string): string | null {
  const id = formUrl.match(/^https:\/\/tally\.so\/(?:r|embed)\/([A-Za-z0-9]+)/)?.[1]
  return id ? `https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1` : null
}
