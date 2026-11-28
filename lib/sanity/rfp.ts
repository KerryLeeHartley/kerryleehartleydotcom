import { defineQuery } from 'next-sanity'
import { client } from '@/lib/sanity/client'

export interface RfpSection {
  _key: string
  heading?: string
  body?: string
  bullets?: string[]
  afterBullets?: string
}

export interface RfpPage {
  title: string
  intro?: string
  sections?: RfpSection[]
  deadlineNote?: string
  formUrl?: string
  formButtonLabel?: string
}

const RFP_PAGE_QUERY = defineQuery(`
  *[_type == "rfpPage" && slug.current == $slug][0] {
    title, intro,
    sections[]{ _key, heading, body, bullets, afterBullets },
    deadlineNote, formUrl, formButtonLabel
  }
`)

const RFP_SLUGS_QUERY = defineQuery(`
  *[_type == "rfpPage" && defined(slug.current)]{ "slug": slug.current }
`)

// The client has no token, so only published pages come back. Edits show within a minute.
export async function getRfpPage(slug: string): Promise<RfpPage | null> {
  return client.fetch<RfpPage | null>(RFP_PAGE_QUERY, { slug }, { next: { revalidate: 60, tags: [`rfp:${slug}`] } })
}

export async function getRfpSlugs(): Promise<{ slug: string }[]> {
  return client.fetch<{ slug: string }[]>(RFP_SLUGS_QUERY)
}
