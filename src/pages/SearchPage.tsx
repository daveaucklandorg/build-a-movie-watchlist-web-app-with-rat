import { useState, useMemo } from 'react';
import { movies } from '../data/movies';
import MovieCard from '../components/MovieCard';
import GenreFilter from '../components/GenreFilter';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const allGenres = useMemo(
    () => [...new Set(movies.flatMap((m) => m.genre))].sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return movies.filter((m) => {
      const matchesText =
        !q || m.title.toLowerCase().includes(q) || m.genre.some((g) => g.toLowerCase().includes(q));
      const matchesGenre =
        selectedGenres.length === 0 || m.genre.some((g) => selectedGenres.includes(g));
      return matchesText && matchesGenre;
    });
  }, [query, selectedGenres]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Search Movies</h1>
      <input
        type="text"
        placeholder="Search by title or genre..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-slate-800 text-white rounded-lg px-4 py-3 mb-4 border border-slate-700 focus:border-indigo-500 focus:outline-none"
      />
      <div className="mb-6">
        <GenreFilter genres={allGenres} selectedGenres={selectedGenres} onGenreChange={setSelectedGenres} />
      </div>
      <p className="text-slate-400 text-sm mb-4">{filtered.length} movie{filtered.length !== 1 ? 's' : ''} found</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
