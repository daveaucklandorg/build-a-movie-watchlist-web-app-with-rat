import type { WatchlistEntry } from '../types';

const STORAGE_KEY = 'movie-watchlist';

export function getWatchlist(): WatchlistEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as WatchlistEntry[];
    }
  } catch {
    // ignore corrupt data
  }
  return [];
}

export function saveWatchlist(entries: WatchlistEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function addToWatchlist(movieId: string): void {
  const list = getWatchlist();
  if (list.some((e) => e.movieId === movieId)) return;
  list.push({
    movieId,
    addedAt: new Date().toISOString(),
    watched: false,
  });
  saveWatchlist(list);
}

export function removeFromWatchlist(movieId: string): void {
  const list = getWatchlist().filter((e) => e.movieId !== movieId);
  saveWatchlist(list);
}

export function updateEntry(movieId: string, updates: Partial<WatchlistEntry>): void {
  const list = getWatchlist().map((e) =>
    e.movieId === movieId ? { ...e, ...updates } : e
  );
  saveWatchlist(list);
}

export function isInWatchlist(movieId: string): boolean {
  return getWatchlist().some((e) => e.movieId === movieId);
}
