import { defineQuery } from 'next-sanity'
import { client } from '@/lib/sanity/client'
import type { BbskChapter, BbskPart } from '@/lib/bbsk-shared'

const PARTS_QUERY = defineQuery(`
  *[_type == "bbskAudioPart"] | order(partNumber asc) {
    partNumber, title, chapter, durationSeconds, "audioUrl": audioFile.asset->url
  }
`)

const PART_QUERY = defineQuery(`
  *[_type == "bbskAudioPart" && partNumber == $n][0] {
    partNumber, title, chapter, durationSeconds, "audioUrl": audioFile.asset->url,
    "transcript": transcript[]{ _key, "children": children[]{ _key, text, marks } }
  }
`)

const fetchOpts = { next: { revalidate: 3600, tags: ['bbsk'] } }

export async function getParts(): Promise<BbskPart[]> {
  return client.fetch<BbskPart[]>(PARTS_QUERY, {}, fetchOpts)
}

export async function getPart(n: number): Promise<BbskPart | null> {
  return client.fetch<BbskPart | null>(PART_QUERY, { n }, fetchOpts)
}

// Chapters are numbered in the order they first appear in the lesson list.
export function groupByChapter(parts: BbskPart[]): BbskChapter[] {
  const chapters: BbskChapter[] = []
  for (const part of parts) {
    let chapter = chapters.find((c) => c.title === part.chapter)
    if (!chapter) {
      chapter = { number: chapters.length + 1, title: part.chapter, parts: [] }
      chapters.push(chapter)
    }
    chapter.parts.push(part)
  }
  return chapters
}
