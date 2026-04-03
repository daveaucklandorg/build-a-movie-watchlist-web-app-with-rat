import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { WatchlistProvider } from './context/WatchlistContext'
import { Navbar } from './components/Navbar'
import { BrowsePage } from './pages/BrowsePage'
import { WatchlistPage } from './pages/WatchlistPage'
import { RecommendationsPage } from './pages/RecommendationsPage'

export default function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<BrowsePage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
          </Routes>
        </main>
      </WatchlistProvider>
    </BrowserRouter>
  )
}
