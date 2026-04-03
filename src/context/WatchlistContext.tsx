import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { WatchlistEntry } from '../types';
import * as storage from '../services/storage';

interface WatchlistContextType {
  watchlist: WatchlistEntry[];
  addToWatchlist: (movieId: string) => void;
  removeFromWatchlist: (movieId: string) => void;
  updateEntry: (movieId: string, updates: Partial<WatchlistEntry>) => void;
  isInWatchlist: (movieId: string) => boolean;
}

const WatchlistContext = createContext<WatchlistContextType | null>(null);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [watchlist, setWatchlist] = useState<WatchlistEntry[]>(() => storage.getWatchlist());

  const addToWatchlist = useCallback((movieId: string) => {
    storage.addToWatchlist(movieId);
    setWatchlist(storage.getWatchlist());
  }, []);

  const removeFromWatchlist = useCallback((movieId: string) => {
    storage.removeFromWatchlist(movieId);
    setWatchlist(storage.getWatchlist());
  }, []);

  const updateEntry = useCallback((movieId: string, updates: Partial<WatchlistEntry>) => {
    storage.updateEntry(movieId, updates);
    setWatchlist(storage.getWatchlist());
  }, []);

  const isInWatchlist = useCallback(
    (movieId: string) => watchlist.some((e) => e.movieId === movieId),
    [watchlist]
  );

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, updateEntry, isInWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextType {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used within WatchlistProvider');
  return ctx;
}
