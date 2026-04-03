import { useState } from 'react';

interface StarRatingProps {
  rating: number;
  onRate: (rating: number) => void;
  disabled?: boolean;
}

export default function StarRating({ rating, onRate, disabled }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={disabled}
          className={`text-2xl transition-colors ${
            disabled
              ? 'cursor-not-allowed opacity-40'
              : 'cursor-pointer hover:scale-110'
          } ${
            star <= (hover || rating)
              ? 'text-yellow-400'
              : 'text-gray-300'
          }`}
          onClick={() => !disabled && onRate(star)}
          onMouseEnter={() => !disabled && setHover(star)}
          onMouseLeave={() => setHover(0)}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
