import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function RecommendationsPage() {
  const { watchlist } = useWatchlist();

  const recommendations = useMemo(() => {
    if (watchlist.length === 0) return [];

    const watchlistIds = new Set(watchlist.map((e) => e.movieId));

    // Count genre frequency in watchlist
    const genreCounts: Record<string, number> = {};
    for (const entry of watchlist) {
      const movie = movies.find((m) => m.id === entry.movieId);
      if (movie) {
        for (const genre of movie.genre) {
          genreCounts[genre] = (genreCounts[genre] || 0) + 1;
        }
      }
    }

    // Score movies not on watchlist by genre overlap
    const candidates = movies
      .filter((m) => !watchlistIds.has(m.id))
      .map((movie) => {
        const score = movie.genre.reduce((sum, g) => sum + (genreCounts[g] || 0), 0);
        return { movie, score };
      })
      .filter((c) => c.score > 0)
      .sort((a, b) => b.score - a.score);

    return candidates.slice(0, 6).map((c) => c.movie);
  }, [watchlist]);

  if (watchlist.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Recommendations</h1>
        <p className="text-slate-400 text-lg">Add some movies to your watchlist first to get recommendations.</p>
        <Link to="/search" className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors">
          Browse Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Recommendations</h1>
      <p className="text-slate-400 mb-6">Based on the genres in your watchlist</p>
      {recommendations.length === 0 ? (
        <p className="text-slate-400">No recommendations available — you may have added all matching movies already.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recommendations.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
