'use client'

import { useCallback, useEffect, useState } from 'react'

// Progress lives in this browser only (no login in v1).
const KEY = 'bbsk-progress-v1'
const EVENT = 'bbsk-progress-change'

function read(): number[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n)) : []
  } catch {
    return []
  }
}

function write(list: number[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // storage blocked: progress just won't be remembered
  }
  window.dispatchEvent(new Event(EVENT))
}

export function useProgress() {
  const [done, setDone] = useState<number[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setDone(read())
    sync()
    setReady(true)
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const isDone = useCallback((n: number) => done.includes(n), [done])

  const setComplete = useCallback((n: number, complete: boolean) => {
    const current = read().filter((x) => x !== n)
    write(complete ? [...current, n] : current)
  }, [])

  return { done, ready, isDone, setComplete }
}
