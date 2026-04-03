import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Movie, WatchlistEntry } from '../types'

interface WatchlistContextType {
  entries: WatchlistEntry[]
  addMovie: (movie: Movie) => void
  removeMovie: (movieId: number) => void
  toggleWatched: (movieId: number) => void
  setRating: (movieId: number, rating: number) => void
  setReview: (movieId: number, review: string) => void
  isInWatchlist: (movieId: number) => boolean
  exportWatchlist: () => void
  importWatchlist: (data: WatchlistEntry[]) => void
}

const WatchlistContext = createContext<WatchlistContextType | null>(null)

const STORAGE_KEY = 'movie-watchlist'

function loadFromStorage(): WatchlistEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<WatchlistEntry[]>(loadFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  const addMovie = useCallback((movie: Movie) => {
    setEntries(prev => {
      if (prev.some(e => e.movie.id === movie.id)) return prev
      return [...prev, { movie, addedAt: new Date().toISOString(), watched: false, rating: null, review: '' }]
    })
  }, [])

  const removeMovie = useCallback((movieId: number) => {
    setEntries(prev => prev.filter(e => e.movie.id !== movieId))
  }, [])

  const toggleWatched = useCallback((movieId: number) => {
    setEntries(prev => prev.map(e => e.movie.id === movieId ? { ...e, watched: !e.watched } : e))
  }, [])

  const setRating = useCallback((movieId: number, rating: number) => {
    setEntries(prev => prev.map(e => e.movie.id === movieId ? { ...e, rating, watched: true } : e))
  }, [])

  const setReview = useCallback((movieId: number, review: string) => {
    setEntries(prev => prev.map(e => e.movie.id === movieId ? { ...e, review } : e))
  }, [])

  const isInWatchlist = useCallback((movieId: number) => {
    return entries.some(e => e.movie.id === movieId)
  }, [entries])

  const exportWatchlist = useCallback(() => {
    const json = JSON.stringify(entries, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'watchlist-export.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [entries])

  const importWatchlist = useCallback((data: WatchlistEntry[]) => {
    setEntries(data)
  }, [])

  return (
    <WatchlistContext.Provider value={{ entries, addMovie, removeMovie, toggleWatched, setRating, setReview, isInWatchlist, exportWatchlist, importWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext)
  if (!ctx) throw new Error('useWatchlist must be used within WatchlistProvider')
  return ctx
}
