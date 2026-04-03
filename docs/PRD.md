# Movie Watchlist - Product Requirements Document

## Overview

A web application that enables users to search for movies, curate a personal watchlist, rate movies they have seen, write short reviews, and receive simple genre-based recommendations.

## Features

### Movie Search
- Browse a catalog of movies
- Search by title with real-time filtering
- Filter by genre

### Watchlist Management
- Add and remove movies from a personal watchlist
- Mark movies as watched or unwatched
- Persistent across sessions via localStorage

### Star Ratings
- 1-5 star rating system for watched movies
- Keyboard-accessible star navigation (ArrowLeft/ArrowRight, Enter/Space)
- Visual hover and focus feedback

### Reviews
- Write short text reviews for any movie on the watchlist
- Inline editing with save on Enter or button click

### Genre Filtering
- Filter the movie catalog by genre
- Genres derived dynamically from the movie catalog

### Recommendations
- Personalized recommendations based on highly-rated genres
- Shows unwatched movies from genres the user rates 3 stars or higher
- Scored and sorted by cumulative genre rating

### Data Export / Import
- Export the full watchlist as a downloadable JSON file
- Import a watchlist from a JSON file, replacing the current list

## Technical Requirements

### Persistence
- All watchlist data stored in browser localStorage
- Automatic save on every state change

### Responsive Design
- Mobile-first responsive layout
- Grid layout adapts from 1 to 4 columns based on viewport

### PWA / Offline Support
- Service worker via vite-plugin-pwa with autoUpdate
- Workbox runtime caching for images and static assets
- Web app manifest for installability

### Accessibility
- ARIA labels on all interactive elements (buttons, inputs, navigation)
- Semantic roles: navigation, search, group
- Keyboard navigation for star ratings (arrow keys, Enter, Space)
- Focus-visible ring styles on all interactive elements
- Screen-reader-friendly labels for all icon-only buttons

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **vite-plugin-pwa** - PWA and service worker support
- **localStorage** - Client-side persistence
