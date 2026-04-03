import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { useWatchlist } from '../context/WatchlistContext';
import StarRating from '../components/StarRating';

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { watchlist, addToWatchlist, removeFromWatchlist, updateEntry, isInWatchlist } = useWatchlist();

  const movie = movies.find((m) => m.id === id);
  if (!movie) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-slate-400 text-lg">Movie not found.</p>
        <Link to="/search" className="text-indigo-400 hover:underline mt-2 inline-block">Back to Search</Link>
      </div>
    );
  }

  const onList = isInWatchlist(movie.id);
  const entry = watchlist.find((e) => e.movieId === movie.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/search" className="text-indigo-400 hover:underline text-sm mb-4 inline-block">&larr; Back to Search</Link>
      <div className="bg-slate-800 rounded-lg overflow-hidden">
        <div className="bg-slate-700 h-56 flex items-center justify-center">
          <span className="text-6xl font-bold text-white/20">{movie.title[0]}</span>
        </div>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
          <p className="text-slate-400 mt-1">{movie.year} &middot; {movie.genre.join(', ')}</p>
          <p className="text-slate-400 text-sm mt-1">Directed by {movie.director}</p>
          <p className="text-slate-300 mt-4 leading-relaxed">{movie.description}</p>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => (onList ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id))}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                onList
                  ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              {onList ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>
          </div>

          {onList && (
            <div className="mt-6 border-t border-slate-700 pt-6 space-y-4">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Your Rating</label>
                <StarRating
                  value={entry?.rating ?? 0}
                  onChange={(rating) => updateEntry(movie.id, { rating })}
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Your Review</label>
                <textarea
                  value={entry?.review ?? ''}
                  onChange={(e) => updateEntry(movie.id, { review: e.target.value })}
                  placeholder="Write your review..."
                  rows={4}
                  className="w-full bg-slate-900 text-white rounded-lg px-4 py-3 border border-slate-700 focus:border-indigo-500 focus:outline-none resize-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-slate-300 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={entry?.watched ?? false}
                    onChange={(e) => updateEntry(movie.id, { watched: e.target.checked })}
                    className="w-4 h-4 rounded bg-slate-700 border-slate-600"
                  />
                  Watched
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
