export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  poster: string;
  description: string;
  director: string;
}

export interface WatchlistEntry {
  movieId: string;
  addedAt: string; // ISO date
  watched: boolean;
  rating?: number; // 1-5
  review?: string;
}

export interface AppState {
  watchlist: WatchlistEntry[];
  movies: Movie[]; // local catalogue
}
