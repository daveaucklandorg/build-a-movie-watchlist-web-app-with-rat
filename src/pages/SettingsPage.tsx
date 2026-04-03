import { useRef, useState } from 'react';
import type { AppState } from '../types';
import { INITIAL_STATE } from '../types';
import { clearState } from '../store';

interface SettingsPageProps {
  state: AppState;
  onUpdate: (state: AppState) => void;
}

export default function SettingsPage({ state, onUpdate }: SettingsPageProps) {
  const [apiKey, setApiKey] = useState(state.tmdbApiKey ?? '');
  const [importStatus, setImportStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const saveApiKey = () => {
    onUpdate({ ...state, tmdbApiKey: apiKey || undefined });
  };

  const exportData = () => {
    const json = JSON.stringify(state, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'movie-watchlist-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as AppState;
        if (!parsed.version) parsed.version = 1;
        if (!Array.isArray(parsed.watchlist)) {
          setImportStatus('Invalid data format.');
          return;
        }
        onUpdate(parsed);
        setImportStatus('Data imported successfully!');
      } catch {
        setImportStatus('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearState();
      onUpdate({ ...INITIAL_STATE });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Settings
      </h2>

      {/* TMDB API Key */}
      <section className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          TMDB API Key
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Enter your TMDB API key to enable movie search from the TMDB database.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter API key..."
            className="flex-1 px-3 py-2 border dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={saveApiKey}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </section>

      {/* Export */}
      <section className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Export Data
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Download all your watchlist data as a JSON file.
        </p>
        <button
          onClick={exportData}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Export as JSON
        </button>
      </section>

      {/* Import */}
      <section className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Import Data
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Upload a JSON file to restore your watchlist data.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={importData}
          className="block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
        />
        {importStatus && (
          <p className="mt-2 text-sm text-green-600 dark:text-green-400">{importStatus}</p>
        )}
      </section>

      {/* Clear Data */}
      <section className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Clear All Data
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Remove all watchlist data and reset the app. This cannot be undone.
        </p>
        <button
          onClick={clearAllData}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Clear All Data
        </button>
      </section>
    </div>
  );
}
