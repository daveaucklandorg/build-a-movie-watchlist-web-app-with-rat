import { type AppState, INITIAL_STATE } from './types';

const STORAGE_KEY = 'movie-watchlist-state';

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (!parsed.version) {
        parsed.version = 1;
      }
      return parsed;
    }
  } catch {
    // corrupted data, start fresh
  }
  return { ...INITIAL_STATE };
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY);
}
