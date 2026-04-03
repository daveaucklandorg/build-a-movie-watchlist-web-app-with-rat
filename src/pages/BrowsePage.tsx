import { useState, useMemo } from 'react'
import { movieCatalog } from '../data/movies'
import { MovieCard } from '../components/MovieCard'

export function BrowsePage() {
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')

  const allGenres = useMemo(() => {
    const genres = new Set<string>()
    movieCatalog.forEach(m => m.genre.forEach(g => genres.add(g)))
    return Array.from(genres).sort()
  }, [])

  const filtered = useMemo(() => {
    return movieCatalog.filter(movie => {
      const matchesSearch = !search || movie.title.toLowerCase().includes(search.toLowerCase())
      const matchesGenre = !selectedGenre || movie.genre.includes(selectedGenre)
      return matchesSearch && matchesGenre
    })
  }, [search, selectedGenre])

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Browse Movies</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6" role="search" aria-label="Movie search">
        <div className="flex-1">
          <label htmlFor="movie-search" className="sr-only">Search movies</label>
          <input
            id="movie-search"
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies by title"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          />
        </div>
        <div>
          <label htmlFor="genre-filter" className="sr-only">Filter by genre</label>
          <select
            id="genre-filter"
            aria-label="Filter movies by genre"
            value={selectedGenre}
            onChange={e => setSelectedGenre(e.target.value)}
            className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          >
            <option value="">All Genres</option>
            {allGenres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-slate-400 text-center py-12">No movies found matching your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}
