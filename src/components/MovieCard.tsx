import { Link } from 'react-router-dom';
import type { Movie } from '../types';
import { useWatchlist } from '../context/WatchlistContext';

const genreColors: Record<string, string> = {
  Action: 'bg-red-700',
  Drama: 'bg-blue-700',
  Comedy: 'bg-yellow-700',
  'Sci-Fi': 'bg-purple-700',
  Thriller: 'bg-gray-700',
  Horror: 'bg-green-900',
  Crime: 'bg-orange-800',
  Romance: 'bg-pink-700',
  Animation: 'bg-teal-600',
  Adventure: 'bg-emerald-700',
};

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { addToWatchlist, isInWatchlist } = useWatchlist();
  const onList = isInWatchlist(movie.id);
  const color = genreColors[movie.genre[0]] || 'bg-slate-600';

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
      <Link to={`/movie/${movie.id}`}>
        <div className={`${color} h-48 flex items-center justify-center`}>
          <span className="text-4xl font-bold text-white/30">{movie.title[0]}</span>
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/movie/${movie.id}`} className="text-white font-semibold hover:text-indigo-400 transition-colors">
          {movie.title}
        </Link>
        <p className="text-slate-400 text-sm mt-1">{movie.year} &middot; {movie.genre.join(', ')}</p>
        <div className="mt-auto pt-4">
          <button
            type="button"
            disabled={onList}
            onClick={() => addToWatchlist(movie.id)}
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
              onList
                ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
          >
            {onList ? 'On Watchlist' : 'Add to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  );
}
