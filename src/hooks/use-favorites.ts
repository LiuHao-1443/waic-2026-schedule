import { useCallback, useEffect, useState } from 'react'

const KEY = 'waic2026-favorites'

function load(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favs, setFavs] = useState<string[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(favs))
    } catch {
      /* ignore */
    }
  }, [favs])

  const toggle = useCallback((id: string) => {
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])
  const has = useCallback((id: string) => favs.includes(id), [favs])
  const clear = useCallback(() => setFavs([]), [])

  return { favs, toggle, has, clear }
}
