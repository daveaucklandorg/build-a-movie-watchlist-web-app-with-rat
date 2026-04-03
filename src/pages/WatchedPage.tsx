import { useState, useMemo } from 'react';
import type { AppState } from '../types';
import MovieCard from '../components/MovieCard';
import GenreFilter from '../components/GenreFilter';

interface WatchedPageProps {
  state: AppState;
  onUpdate: (state: AppState) => void;
}

export default function WatchedPage({ state, onUpdate }: WatchedPageProps) {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const watchedEntries = state.watchlist.filter((e) => e.watched);

  // Derive genres only from watched movies
  const genres = useMemo(() => {
    const genreSet = new Set<string>();
    for (const entry of watchedEntries) {
      for (const g of entry.movie.genres) {
        genreSet.add(g);
      }
    }
    return Array.from(genreSet).sort();
  }, [watchedEntries]);

  const filtered = selectedGenre
    ? watchedEntries.filter((e) => e.movie.genres.includes(selectedGenre))
    : watchedEntries;

  const rateMovie = (movieId: number, rating: number) => {
    onUpdate({
      ...state,
      watchlist: state.watchlist.map((e) =>
        e.movie.id === movieId ? { ...e, rating } : e
      ),
    });
  };

  const reviewMovie = (movieId: number, review: string) => {
    onUpdate({
      ...state,
      watchlist: state.watchlist.map((e) =>
        e.movie.id === movieId ? { ...e, review } : e
      ),
    });
  };

  const removeFromWatchlist = (movieId: number) => {
    onUpdate({
      ...state,
      watchlist: state.watchlist.filter((e) => e.movie.id !== movieId),
    });
  };

  const toggleWatched = (movieId: number) => {
    onUpdate({
      ...state,
      watchlist: state.watchlist.map((e) =>
        e.movie.id === movieId ? { ...e, watched: !e.watched } : e
      ),
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Watched Movies ({watchedEntries.length})
      </h2>

      {genres.length > 0 && (
        <div className="mb-6">
          <GenreFilter
            genres={genres}
            selected={selectedGenre}
            onSelect={setSelectedGenre}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-gray-500">
          {watchedEntries.length === 0
            ? 'No watched movies yet. Mark movies as watched from your watchlist!'
            : 'No movies match this filter.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((entry) => (
            <MovieCard
              key={entry.movie.id}
              movie={entry.movie}
              entry={entry}
              onRemove={() => removeFromWatchlist(entry.movie.id)}
              onToggleWatched={() => toggleWatched(entry.movie.id)}
              onRate={(r) => rateMovie(entry.movie.id, r)}
              onReview={(r) => reviewMovie(entry.movie.id, r)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
