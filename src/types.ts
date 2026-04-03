export interface Movie {
  id: number;
  title: string;
  year: number;
  genres: string[];
  overview: string;
  posterUrl?: string;
}

export interface WatchlistEntry {
  movie: Movie;
  addedAt: string;
  watched: boolean;
  rating?: number;
  review?: string;
}

export interface AppState {
  version: number;
  watchlist: WatchlistEntry[];
  tmdbApiKey?: string;
}

export const INITIAL_STATE: AppState = {
  version: 1,
  watchlist: [],
};
