import { useMemo } from 'react'
import { useWatchlist } from '../context/WatchlistContext'
import { movieCatalog } from '../data/movies'
import { MovieCard } from '../components/MovieCard'

export function RecommendationsPage() {
  const { entries } = useWatchlist()

  const recommendations = useMemo(() => {
    const ratedEntries = entries.filter(e => e.rating && e.rating >= 3)
    if (ratedEntries.length === 0) return []

    const genreScores = new Map<string, number>()
    for (const entry of ratedEntries) {
      for (const genre of entry.movie.genre) {
        genreScores.set(genre, (genreScores.get(genre) || 0) + (entry.rating || 0))
      }
    }

    const watchlistIds = new Set(entries.map(e => e.movie.id))
    const candidates = movieCatalog.filter(m => !watchlistIds.has(m.id))

    const scored = candidates.map(movie => {
      const score = movie.genre.reduce((sum, g) => sum + (genreScores.get(g) || 0), 0)
      return { movie, score }
    })

    scored.sort((a, b) => b.score - a.score)
    return scored.filter(s => s.score > 0).map(s => s.movie)
  }, [entries])

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Recommendations</h1>

      {recommendations.length === 0 ? (
        <p className="text-slate-400 text-center py-12">
          Rate some movies 3 stars or higher to get personalized recommendations!
        </p>
      ) : (
        <>
          <p className="text-slate-400 mb-6">Based on genres you rate highly, you might enjoy these:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recommendations.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
