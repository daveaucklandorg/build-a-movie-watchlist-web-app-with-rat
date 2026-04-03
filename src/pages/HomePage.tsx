import { useState, useMemo } from 'react';
import type { AppState, WatchlistEntry } from '../types';
import { movieCatalog } from '../catalog';
import MovieCard from '../components/MovieCard';

interface HomePageProps {
  state: AppState;
  onUpdate: (state: AppState) => void;
}

export default function HomePage({ state, onUpdate }: HomePageProps) {
  const [search, setSearch] = useState('');

  const watchlistIds = new Set(state.watchlist.map((e) => e.movie.id));

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return movieCatalog.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
    );
  }, [search]);

  const addToWatchlist = (movieId: number) => {
    if (watchlistIds.has(movieId)) return;
    const movie = movieCatalog.find((m) => m.id === movieId);
    if (!movie) return;
    const entry: WatchlistEntry = {
      movie,
      addedAt: new Date().toISOString(),
      watched: false,
    };
    onUpdate({ ...state, watchlist: [...state.watchlist, entry] });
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

  // Recommendations: genres with avg rating >= 3.5
  const recommendations = useMemo(() => {
    const ratedEntries = state.watchlist.filter(
      (e) => e.watched && e.rating !== undefined && e.rating > 0
    );

    if (ratedEntries.length === 0) return null;

    const genreRatings: Record<string, number[]> = {};
    for (const entry of ratedEntries) {
      for (const genre of entry.movie.genres) {
        if (!genreRatings[genre]) genreRatings[genre] = [];
        genreRatings[genre].push(entry.rating!);
      }
    }

    const goodGenres = Object.entries(genreRatings)
      .filter(([, ratings]) => {
        const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
        return avg >= 3.5;
      })
      .map(([genre]) => genre);

    if (goodGenres.length === 0) return [];

    return movieCatalog.filter(
      (m) =>
        !watchlistIds.has(m.id) &&
        m.genres.some((g) => goodGenres.includes(g))
    );
  }, [state.watchlist, watchlistIds]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search movies by title or genre..."
          className="w-full max-w-xl mx-auto block px-4 py-3 border dark:border-gray-600 rounded-xl text-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Search Results */}
      {search.trim() && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Search Results ({searchResults.length})
          </h2>
          {searchResults.length === 0 ? (
            <p className="text-gray-500">No movies found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {searchResults.map((movie) => {
                const entry = state.watchlist.find(
                  (e) => e.movie.id === movie.id
                );
                return (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    entry={entry}
                    onAdd={() => addToWatchlist(movie.id)}
                    onRemove={() => removeFromWatchlist(movie.id)}
                    onToggleWatched={() => toggleWatched(movie.id)}
                    onRate={(r) => rateMovie(movie.id, r)}
                    onReview={(r) => reviewMovie(movie.id, r)}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Watchlist */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          My Watchlist ({state.watchlist.length})
        </h2>
        {state.watchlist.length === 0 ? (
          <p className="text-gray-500">
            Search for movies above and add them to your watchlist.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {state.watchlist.map((entry) => (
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
      </section>

      {/* Recommendations */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Recommendations
        </h2>
        {recommendations === null ? (
          <p className="text-gray-500">Rate some movies to get recommendations</p>
        ) : recommendations.length === 0 ? (
          <p className="text-gray-500">
            No recommendations available. Try rating more movies highly!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recommendations.slice(0, 8).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onAdd={() => addToWatchlist(movie.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
