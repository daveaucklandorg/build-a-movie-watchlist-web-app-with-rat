import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function HomePage() {
  const { watchlist } = useWatchlist();

  const stats = useMemo(() => {
    const rated = watchlist.filter((e) => e.rating);
    const avgRating = rated.length > 0 ? rated.reduce((sum, e) => sum + (e.rating ?? 0), 0) / rated.length : 0;
    return { count: watchlist.length, avgRating };
  }, [watchlist]);

  const recentMovies = useMemo(() => {
    return [...watchlist]
      .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
      .slice(0, 3)
      .map((entry) => movies.find((m) => m.id === entry.movieId))
      .filter((m): m is (typeof movies)[number] => m !== undefined);
  }, [watchlist]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome to MovieList</h1>
        <p className="text-slate-400 text-lg">Track, rate, and discover movies you love</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-slate-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-2">Watchlist Summary</h2>
          <p className="text-slate-400">
            <span className="text-2xl font-bold text-indigo-400">{stats.count}</span> movie{stats.count !== 1 ? 's' : ''} on your watchlist
          </p>
          {stats.avgRating > 0 && (
            <p className="text-slate-400 mt-1">
              Average rating: <span className="text-yellow-400 font-medium">{stats.avgRating.toFixed(1)} ★</span>
            </p>
          )}
        </div>
        <div className="bg-slate-800 rounded-lg p-6 flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-white mb-1">Quick Links</h2>
          <Link to="/search" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-center hover:bg-indigo-500 transition-colors">
            Search Movies
          </Link>
          <Link to="/watchlist" className="px-4 py-2 bg-slate-700 text-white rounded-lg text-center hover:bg-slate-600 transition-colors">
            View Watchlist
          </Link>
        </div>
      </div>

      {recentMovies.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Recently Added</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
