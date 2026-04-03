export interface Movie {
  id: number
  title: string
  year: number
  genre: string[]
  overview: string
  poster: string
}

export interface WatchlistEntry {
  movie: Movie
  addedAt: string
  watched: boolean
  rating: number | null
  review: string
}
