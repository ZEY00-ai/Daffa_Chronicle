import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchChronicleMonths } from '../services/chronicleService'
import { buildTimeline } from '../utils/buildTimeline'

const CACHE_KEY = 'chronicle-cache-v1'
const REFRESH_AFTER = 60 * 1000 // 1 menit

function readCache() {
  try {
    const rows = JSON.parse(localStorage.getItem(CACHE_KEY))
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

function writeCache(rows) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(rows))
  } catch {
    // penyimpanan penuh atau diblokir: abaikan
  }
}

export function useChronicle() {
  const [rows, setRows] = useState(readCache)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const lastFetch = useRef(0)

  useEffect(() => {
    async function revalidate() {
      lastFetch.current = Date.now()
      try {
        const fresh = await fetchChronicleMonths()
        setRows(fresh)
        writeCache(fresh)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    // saat kembali ke tab ini, ambil ulang kalau datanya sudah lama
    function onVisible() {
      const stale = Date.now() - lastFetch.current > REFRESH_AFTER
      if (document.visibilityState === 'visible' && stale) revalidate()
    }

    revalidate()
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])

  const timeline = useMemo(() => buildTimeline(rows), [rows])

  return { timeline, loading, error }
}