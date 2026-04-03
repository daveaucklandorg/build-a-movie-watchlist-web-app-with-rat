import { NavLink } from 'react-router-dom'

export function Navbar() {
  return (
    <nav role="navigation" aria-label="Main navigation" className="bg-slate-800 border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/" aria-label="Home - Movie Watchlist" className="text-xl font-bold text-indigo-400 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none rounded">
          🎬 Movie Watchlist
        </NavLink>
        <div className="flex gap-4">
          <NavLink
            to="/"
            aria-label="Browse movies"
            className={({ isActive }) =>
              `px-3 py-1 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Browse
          </NavLink>
          <NavLink
            to="/watchlist"
            aria-label="My watchlist"
            className={({ isActive }) =>
              `px-3 py-1 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            My Watchlist
          </NavLink>
          <NavLink
            to="/recommendations"
            aria-label="Recommendations"
            className={({ isActive }) =>
              `px-3 py-1 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none ${
                isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Recommendations
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
