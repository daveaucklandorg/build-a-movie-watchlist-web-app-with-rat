interface GenreFilterProps {
  genres: string[];
  selectedGenres: string[];
  onGenreChange: (genres: string[]) => void;
}

export default function GenreFilter({ genres, selectedGenres, onGenreChange }: GenreFilterProps) {
  const toggle = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      onGenreChange(selectedGenres.filter((g) => g !== genre));
    } else {
      onGenreChange([...selectedGenres, genre]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          onClick={() => toggle(genre)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            selectedGenres.includes(genre)
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
