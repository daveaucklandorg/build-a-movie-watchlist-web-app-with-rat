import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { useWatchlist } from '../context/WatchlistContext';
import GenreFilter from '../components/GenreFilter';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const allGenres = useMemo(
    () => [...new Set(movies.flatMap((m) => m.genre))].sort(),
    []
  );

  const entries = useMemo(() => {
    return watchlist
      .map((entry) => {
        const movie = movies.find((m) => m.id === entry.movieId);
        return movie ? { entry, movie } : null;
      })
      .filter(
        (item): item is { entry: (typeof watchlist)[number]; movie: (typeof movies)[number] } =>
          item !== null
      )
      .filter(
        ({ movie }) =>
          selectedGenres.length === 0 || movie.genre.some((g) => selectedGenres.includes(g))
      );
  }, [watchlist, selectedGenres]);

  if (watchlist.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Your Watchlist</h1>
        <p className="text-slate-400 text-lg">Your watchlist is empty.</p>
        <Link to="/search" className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors">
          Browse Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Your Watchlist</h1>
      <div className="mb-6">
        <GenreFilter genres={allGenres} selectedGenres={selectedGenres} onGenreChange={setSelectedGenres} />
      </div>
      <div className="space-y-4">
        {entries.map(({ entry, movie }) => (
          <div key={movie.id} className="bg-slate-800 rounded-lg p-4 flex items-center gap-4">
            <Link to={`/movie/${movie.id}`} className="shrink-0 w-16 h-20 bg-slate-700 rounded flex items-center justify-center">
              <span className="text-2xl font-bold text-white/30">{movie.title[0]}</span>
            </Link>
            <div className="flex-1 min-w-0">
              <Link to={`/movie/${movie.id}`} className="text-white font-semibold hover:text-indigo-400 transition-colors">
                {movie.title}
              </Link>
              <p className="text-slate-400 text-sm">{movie.year} &middot; {movie.genre.join(', ')}</p>
              <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
                {entry.rating && <span className="text-yellow-400">{'★'.repeat(entry.rating)}{'☆'.repeat(5 - entry.rating)}</span>}
                {entry.review && <span className="truncate max-w-xs">{entry.review}</span>}
                <span className={entry.watched ? 'text-green-400' : 'text-slate-500'}>
                  {entry.watched ? 'Watched' : 'Not watched'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeFromWatchlist(movie.id)}
              className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors text-sm font-medium"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
