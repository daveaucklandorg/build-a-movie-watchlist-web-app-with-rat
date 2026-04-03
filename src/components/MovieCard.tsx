import { Movie } from '../types'
import { useWatchlist } from '../context/WatchlistContext'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const { addMovie, removeMovie, isInWatchlist } = useWatchlist()
  const inList = isInWatchlist(movie.id)

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
        className="w-full h-56 object-cover"
        loading="lazy"
      />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold mb-1">{movie.title}</h3>
        <p className="text-slate-400 text-sm mb-2">{movie.year}</p>
        <div className="flex flex-wrap gap-1 mb-2">
          {movie.genre.map(g => (
            <span key={g} className="text-xs bg-indigo-600/30 text-indigo-300 px-2 py-0.5 rounded-full">{g}</span>
          ))}
        </div>
        <p className="text-slate-300 text-sm mb-4 line-clamp-3 flex-1">{movie.overview}</p>
        <button
          aria-label={inList ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
          className={`w-full py-2 rounded-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
            inList
              ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
          onClick={() => inList ? removeMovie(movie.id) : addMovie(movie)}
        >
          {inList ? '− Remove' : '+ Add to Watchlist'}
        </button>
      </div>
    </div>
  )
}
