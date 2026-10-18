// One-time loader: reads content/bbsk-bundle/MANIFEST.md and creates one
// bbskAudioPart document per row. It uploads the MP3 as audioFile, reads the
// real length from the MP3, and turns the transcript file into Portable Text
// paragraphs. Safe to re-run (fixed document ids, createOrReplace).
//
// Usage: SANITY_API_TOKEN=... node scripts/bbsk-upload-sanity.mjs [--dry-run]
import { createClient } from '@sanity/client'
import { readFileSync, createReadStream } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'bbsk-bundle')
const dryRun = process.argv.includes('--dry-run')
const FFPROBE = ['/usr/local/bin/ffprobe', '/opt/homebrew/bin/ffprobe', 'ffprobe']

// ---------------------------------------------------------------------------
// Transcript -> paragraphs.
// The source files have blank lines in the middle of sentences (page-wrap
// leftovers), so a blank line is only trusted as a paragraph break when the
// text before it ends a sentence. Every paragraph longer than ~LIMIT characters
// is then grouped at sentence ends. Words are never changed.
// ---------------------------------------------------------------------------
const LIMIT = 520
const ABBREV = /(?:\b(?:Mr|Mrs|Ms|Dr|Inc|Co|Corp|Ltd|vs|No|St|Jr|Sr)|\b[A-Z]|e\.g|i\.e)\.$/

function splitSentences(text) {
  const out = []
  let start = 0
  const re = /[.!?]["'”’)]*\s+(?=[A-Z0-9"'“(])/g
  let m
  while ((m = re.exec(text))) {
    const end = m.index + m[0].trimEnd().length
    if (ABBREV.test(text.slice(start, end))) continue
    out.push(text.slice(start, end).trim())
    start = m.index + m[0].length
  }
  const rest = text.slice(start).trim()
  if (rest) out.push(rest)
  return out
}

export function toParagraphs(raw) {
  const joined = []
  for (const block of raw.split(/\n{2,}/).map((b) => b.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)) {
    const prev = joined[joined.length - 1]
    if (prev && !/[.!?:"'”’)]$/.test(prev)) joined[joined.length - 1] = `${prev} ${block}`
    else joined.push(block)
  }
  const paragraphs = []
  for (const text of joined) {
    if (text.length <= LIMIT) { paragraphs.push(text); continue }
    let current = ''
    for (const sentence of splitSentences(text)) {
      if (current && (current + ' ' + sentence).length > LIMIT) { paragraphs.push(current); current = sentence }
      else current = current ? `${current} ${sentence}` : sentence
    }
    if (current) paragraphs.push(current)
  }
  return paragraphs
}

const toBlocks = (paragraphs) =>
  paragraphs.map((text, i) => ({
    _type: 'block',
    _key: `p${String(i + 1).padStart(3, '0')}`,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `s${String(i + 1).padStart(3, '0')}`, text, marks: [] }],
  }))

function audioSeconds(file) {
  for (const bin of FFPROBE) {
    try {
      const out = execFileSync(bin, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' })
      const n = Math.round(parseFloat(out))
      if (n > 0) return n
    } catch {}
  }
  throw new Error(`Could not read the length of ${file}. Install ffprobe (brew install ffmpeg).`)
}

const rows = readFileSync(join(dir, 'MANIFEST.md'), 'utf8')
  .split('\n')
  .filter((l) => /^\|\s*\d+\s*\|/.test(l))
  .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
  .map(([partNumber, title, chapter, audioFile, transcriptFile]) => ({
    partNumber: Number(partNumber), title, chapter, audioFile, transcriptFile,
  }))

if (rows.length !== 15) throw new Error(`Expected 15 manifest rows, found ${rows.length}`)

if (dryRun) {
  for (const r of rows) {
    const source = readFileSync(join(dir, r.transcriptFile), 'utf8')
    const paras = toParagraphs(source)
    if (paras.join(' ') !== source.replace(/\s+/g, ' ').trim()) throw new Error(`Words changed in ${r.transcriptFile}`)
    const secs = audioSeconds(join(dir, r.audioFile))
    const longest = Math.max(...paras.map((p) => p.length))
    console.log(`${String(r.partNumber).padStart(2)} | ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} | ${String(paras.length).padStart(2)} paragraphs (longest ${longest} chars) | ${r.title}`)
  }
  process.exit(0)
}

const client = createClient({
  projectId: 'k9tyg1im',
  dataset: 'production',
  apiVersion: '2026-06-24',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

for (const r of rows) {
  const file = join(dir, r.audioFile)
  const asset = await client.assets.upload('file', createReadStream(file), {
    filename: r.audioFile,
    contentType: 'audio/mpeg',
  })
  await client.createOrReplace({
    _id: `bbskAudioPart-${String(r.partNumber).padStart(2, '0')}`,
    _type: 'bbskAudioPart',
    partNumber: r.partNumber,
    title: r.title,
    chapter: r.chapter,
    durationSeconds: audioSeconds(file),
    audioFile: { _type: 'file', asset: { _type: 'reference', _ref: asset._id } },
    transcript: toBlocks(toParagraphs(readFileSync(join(dir, r.transcriptFile), 'utf8'))),
  })
  console.log(`done ${r.partNumber}: ${r.title}`)
}
