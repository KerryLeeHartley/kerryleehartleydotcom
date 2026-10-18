'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, Pause, Play, RotateCcw, RotateCw, X } from 'lucide-react'
import { useProgress } from '@/lib/bbsk-progress'
import { formatClock, lessonHref } from '@/lib/bbsk-shared'

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]

interface Props {
  partNumber: number
  title: string
  chapter: string
  audioUrl: string | null
  durationSeconds: number | null
  prev: { partNumber: number; title: string } | null
  next: { partNumber: number; title: string } | null
}

export default function LessonPlayer({ partNumber, title, chapter, audioUrl, durationSeconds, prev, next }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const firstPlaySent = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  // Start from the length read from the MP3 file at upload, then trust the browser once it loads the file.
  const [duration, setDuration] = useState(durationSeconds ?? 0)
  const [rate, setRate] = useState(1)
  const [started, setStarted] = useState(false)
  const [miniClosed, setMiniClosed] = useState(false)
  const { ready, isDone, setComplete } = useProgress()
  const complete = ready && isDone(partNumber)

  // Reset when navigating to another lesson (the page component stays mounted across lesson changes).
  useEffect(() => {
    setPlaying(false)
    setCurrent(0)
    setDuration(durationSeconds ?? 0)
    setStarted(false)
    setMiniClosed(false)
    firstPlaySent.current = false
  }, [partNumber, durationSeconds])

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void audio.play()
    } else {
      audio.pause()
    }
  }

  function onPlay() {
    setPlaying(true)
    setStarted(true)
    setMiniClosed(false)
    if (!firstPlaySent.current) {
      firstPlaySent.current = true
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'audio_play', {
          event_category: 'BBSK Course',
          event_label: title,
          partNumber,
          chapter,
        })
      }
    }
  }

  function skip(seconds: number) {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.min(Math.max(0, audio.currentTime + seconds), audio.duration || duration || 0)
  }

  function seek(value: number) {
    if (audioRef.current) audioRef.current.currentTime = value
    setCurrent(value)
  }

  function changeRate(r: number) {
    setRate(r)
    if (audioRef.current) audioRef.current.playbackRate = r
  }

  function closeMini() {
    audioRef.current?.pause()
    setMiniClosed(true)
  }

  const bigBtn = 'inline-flex items-center justify-center rounded-full transition-transform active:scale-95'

  return (
    <>
      <audio
        ref={audioRef}
        src={audioUrl ?? undefined}
        preload="metadata"
        onPlay={onPlay}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) setDuration(e.currentTarget.duration)
          e.currentTarget.playbackRate = rate
        }}
      />

      {/* Player card */}
      <div className="bbsk-hero rounded-3xl p-6 shadow-xl md:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[color:var(--bbsk-gold)]">{chapter}</p>
        <h2 className="mt-2 text-2xl font-extrabold leading-snug md:text-3xl">
          Part {partNumber}: {title}
        </h2>

        <div className="mt-8 flex items-center justify-center gap-5 md:gap-8">
          <button
            type="button"
            onClick={() => skip(-15)}
            className={`${bigBtn} h-16 w-16 flex-col bg-white/15 text-white hover:bg-white/25`}
            aria-label="Back 15 seconds"
          >
            <RotateCcw className="h-6 w-6" aria-hidden />
            <span className="text-xs font-bold">15</span>
          </button>
          <button
            type="button"
            onClick={togglePlay}
            disabled={!audioUrl}
            className={`${bigBtn} h-24 w-24 bg-[color:var(--bbsk-gold)] text-[color:var(--bbsk-night)] shadow-lg hover:brightness-105 md:h-28 md:w-28`}
            aria-label={playing ? 'Pause lesson' : 'Play lesson'}
          >
            {playing ? <Pause className="h-11 w-11" aria-hidden /> : <Play className="ml-1 h-11 w-11" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => skip(15)}
            className={`${bigBtn} h-16 w-16 flex-col bg-white/15 text-white hover:bg-white/25`}
            aria-label="Forward 15 seconds"
          >
            <RotateCw className="h-6 w-6" aria-hidden />
            <span className="text-xs font-bold">15</span>
          </button>
        </div>

        <div className="mt-8">
          <input
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={1}
            value={Math.min(current, Math.max(duration, 1))}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Lesson progress"
            className="bbsk-range w-full"
          />
          <div className="mt-1 flex justify-between text-lg font-semibold tabular-nums">
            <span>{formatClock(current)}</span>
            <span>{formatClock(duration)}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Playback speed">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeRate(s)}
              aria-pressed={rate === s}
              className={`min-w-[4.25rem] rounded-full px-4 py-2.5 text-lg font-bold transition-colors ${
                rate === s ? 'bg-white text-[color:var(--bbsk-night)]' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>

      </div>

      {/* Mark complete, previous, next */}
      <div className="mt-6 space-y-4">
        <button
          type="button"
          onClick={() => setComplete(partNumber, !complete)}
          aria-pressed={complete}
          className={`flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-5 text-xl font-bold transition-colors ${
            complete ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-[color:var(--bbsk-night)] text-white hover:bg-[color:var(--bbsk-plum)]'
          }`}
        >
          <Check className="h-6 w-6" aria-hidden />
          {complete ? 'Lesson complete (tap to undo)' : 'Mark complete'}
        </button>
        <div className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              href={lessonHref(prev.partNumber)}
              className="rounded-2xl border-2 border-[color:var(--bbsk-night)] px-5 py-4 text-lg font-bold leading-snug hover:bg-orange-50"
            >
              <span className="block text-sm uppercase tracking-wider text-black/60">Previous</span>
              Part {prev.partNumber}: {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={lessonHref(next.partNumber)}
              className="rounded-2xl bg-[color:var(--bbsk-gold)] px-5 py-4 text-lg font-bold leading-snug text-[color:var(--bbsk-night)] hover:brightness-105 sm:text-right"
            >
              <span className="block text-sm uppercase tracking-wider text-black/60">Next</span>
              Part {next.partNumber}: {next.title}
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>

      {/* Sticky mini player: stays at the bottom while the transcript is scrolled */}
      {started && !miniClosed && (
        <div
          className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-[color:var(--bbsk-night)] text-white shadow-[0_-8px_24px_rgba(0,0,0,0.35)]"
          role="region"
          aria-label="Mini player"
        >
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
            <button
              type="button"
              onClick={togglePlay}
              className={`${bigBtn} h-14 w-14 shrink-0 bg-[color:var(--bbsk-gold)] text-[color:var(--bbsk-night)]`}
              aria-label={playing ? 'Pause lesson' : 'Play lesson'}
            >
              {playing ? <Pause className="h-7 w-7" aria-hidden /> : <Play className="ml-0.5 h-7 w-7" aria-hidden />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-bold leading-tight">
                Part {partNumber}: {title}
              </p>
              <p className="text-base tabular-nums text-white/75">
                {formatClock(current)} / {formatClock(duration)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => skip(-15)}
              className={`${bigBtn} hidden h-12 w-12 shrink-0 bg-white/15 hover:bg-white/25 sm:inline-flex`}
              aria-label="Back 15 seconds"
            >
              <RotateCcw className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => skip(15)}
              className={`${bigBtn} hidden h-12 w-12 shrink-0 bg-white/15 hover:bg-white/25 sm:inline-flex`}
              aria-label="Forward 15 seconds"
            >
              <RotateCw className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={closeMini}
              className={`${bigBtn} h-12 w-12 shrink-0 bg-white/15 hover:bg-white/25`}
              aria-label="Close mini player"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
