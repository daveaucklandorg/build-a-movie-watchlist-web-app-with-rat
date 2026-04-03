import { useState, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import type { AppState } from './types';
import { loadState, saveState } from './store';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import WatchedPage from './pages/WatchedPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [state, setState] = useState<AppState>(loadState);

  const handleUpdate = useCallback((newState: AppState) => {
    setState(newState);
    saveState(newState);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage state={state} onUpdate={handleUpdate} />} />
        <Route path="/watched" element={<WatchedPage state={state} onUpdate={handleUpdate} />} />
        <Route path="/settings" element={<SettingsPage state={state} onUpdate={handleUpdate} />} />
      </Routes>
    </div>
  );
}

export default App;
