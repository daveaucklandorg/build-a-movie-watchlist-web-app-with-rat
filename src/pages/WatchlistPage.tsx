import { useRef, useState } from 'react'
import { useWatchlist } from '../context/WatchlistContext'
import { StarRating } from '../components/StarRating'
import { WatchlistEntry } from '../types'

export function WatchlistPage() {
  const { entries, removeMovie, toggleWatched, setRating, setReview, exportWatchlist, importWatchlist } = useWatchlist()
  const [editingReview, setEditingReview] = useState<number | null>(null)
  const [reviewText, setReviewText] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target?.result as string) as WatchlistEntry[]
        if (Array.isArray(data)) {
          importWatchlist(data)
        }
      } catch {
        alert('Invalid watchlist file.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const startReview = (movieId: number, current: string) => {
    setEditingReview(movieId)
    setReviewText(current)
  }

  const saveReview = (movieId: number) => {
    setReview(movieId, reviewText)
    setEditingReview(null)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <div className="flex gap-2">
          <button
            aria-label="Export watchlist as JSON"
            onClick={exportWatchlist}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          >
            Export
          </button>
          <button
            aria-label="Import watchlist from JSON file"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          >
            Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            aria-label="Choose watchlist file to import"
            onChange={handleImport}
            className="hidden"
          />
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="text-slate-400 text-center py-12">Your watchlist is empty. Browse movies to add some!</p>
      ) : (
        <div className="space-y-4">
          {entries.map(entry => (
            <div key={entry.movie.id} className="bg-slate-800 rounded-lg p-4 flex gap-4">
              <img
                src={entry.movie.poster}
                alt={`${entry.movie.title} poster`}
                className="w-24 h-36 object-cover rounded"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{entry.movie.title}</h3>
                    <p className="text-slate-400 text-sm">{entry.movie.year} &middot; {entry.movie.genre.join(', ')}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      aria-label={entry.watched ? `Mark ${entry.movie.title} as unwatched` : `Mark ${entry.movie.title} as watched`}
                      onClick={() => toggleWatched(entry.movie.id)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                        entry.watched ? 'bg-green-600/20 text-green-400' : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {entry.watched ? '✓ Watched' : 'Unwatched'}
                    </button>
                    <button
                      aria-label={`Remove ${entry.movie.title} from watchlist`}
                      onClick={() => removeMovie(entry.movie.id)}
                      className="px-3 py-1 rounded text-sm font-medium bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="mt-2">
                  <StarRating rating={entry.rating} onRate={(r) => setRating(entry.movie.id, r)} />
                </div>

                <div className="mt-2">
                  {editingReview === entry.movie.id ? (
                    <div className="flex gap-2">
                      <label htmlFor={`review-${entry.movie.id}`} className="sr-only">Review for {entry.movie.title}</label>
                      <input
                        id={`review-${entry.movie.id}`}
                        type="text"
                        aria-label={`Write review for ${entry.movie.title}`}
                        value={reviewText}
                        onChange={e => setReviewText(e.target.value)}
                        placeholder="Write a short review..."
                        className="flex-1 bg-slate-700 border border-slate-600 rounded px-3 py-1 text-sm text-slate-100 placeholder-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                        onKeyDown={e => e.key === 'Enter' && saveReview(entry.movie.id)}
                      />
                      <button
                        aria-label={`Save review for ${entry.movie.title}`}
                        onClick={() => saveReview(entry.movie.id)}
                        className="px-3 py-1 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <button
                      aria-label={entry.review ? `Edit review for ${entry.movie.title}` : `Add review for ${entry.movie.title}`}
                      onClick={() => startReview(entry.movie.id, entry.review)}
                      className="text-sm text-slate-400 hover:text-slate-200 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none rounded"
                    >
                      {entry.review ? `"${entry.review}" (click to edit)` : '+ Add review'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
