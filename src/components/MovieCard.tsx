import { useState } from 'react';
import type { Movie, WatchlistEntry } from '../types';
import StarRating from './StarRating';

interface MovieCardProps {
  movie: Movie;
  entry?: WatchlistEntry;
  onAdd?: () => void;
  onRemove?: () => void;
  onToggleWatched?: () => void;
  onRate?: (rating: number) => void;
  onReview?: (review: string) => void;
}

function PosterFallback({ title }: { title: string }) {
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const hue = title.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;

  return (
    <div
      className="w-full h-full flex items-center justify-center text-white text-3xl font-bold rounded-lg"
      style={{ backgroundColor: `hsl(${hue}, 50%, 40%)` }}
    >
      {initials}
    </div>
  );
}

export default function MovieCard({
  movie,
  entry,
  onAdd,
  onRemove,
  onToggleWatched,
  onRate,
  onReview,
}: MovieCardProps) {
  const [reviewText, setReviewText] = useState(entry?.review ?? '');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isInWatchlist = !!entry;
  const isWatched = entry?.watched ?? false;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="relative w-full h-64">
        {movie.posterUrl && !imgError ? (
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <PosterFallback title={movie.title} />
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 leading-tight">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{movie.year}</p>
        <div className="flex flex-wrap gap-1">
          {movie.genres.map((g) => (
            <span
              key={g}
              className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-full"
            >
              {g}
            </span>
          ))}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 flex-1">
          {movie.overview}
        </p>

        {isWatched && onRate && (
          <div className="mt-1">
            <StarRating rating={entry?.rating ?? 0} onRate={onRate} />
          </div>
        )}

        {isWatched && (
          <div className="mt-1">
            {showReviewForm ? (
              <div className="space-y-1">
                <textarea
                  className="w-full border dark:border-gray-600 rounded p-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  rows={3}
                  maxLength={500}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Write a short review..."
                />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{reviewText.length} / 500</span>
                  <div className="flex gap-2">
                    <button
                      className="text-xs px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                      onClick={() => {
                        if (reviewText.length <= 500 && onReview) {
                          onReview(reviewText);
                          setShowReviewForm(false);
                        }
                      }}
                    >
                      Save
                    </button>
                    <button
                      className="text-xs px-3 py-1 bg-gray-200 dark:bg-gray-600 rounded hover:bg-gray-300"
                      onClick={() => setShowReviewForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                onClick={() => setShowReviewForm(true)}
              >
                {entry?.review ? 'Edit Review' : 'Add Review'}
              </button>
            )}
            {!showReviewForm && entry?.review && (
              <p className="text-sm italic text-gray-600 dark:text-gray-300 mt-1">
                &ldquo;{entry.review}&rdquo;
              </p>
            )}
          </div>
        )}

        <div className="mt-auto pt-2 flex flex-wrap gap-2">
          {!isInWatchlist && onAdd && (
            <button
              className="text-sm px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              onClick={onAdd}
            >
              + Watchlist
            </button>
          )}
          {isInWatchlist && onRemove && (
            <button
              className="text-sm px-3 py-1.5 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded-lg hover:bg-red-200 transition"
              onClick={onRemove}
            >
              Remove
            </button>
          )}
          {isInWatchlist && onToggleWatched && (
            <button
              className={`text-sm px-3 py-1.5 rounded-lg transition ${
                isWatched
                  ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200'
              }`}
              onClick={onToggleWatched}
            >
              {isWatched ? '✓ Watched' : 'Mark Watched'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
