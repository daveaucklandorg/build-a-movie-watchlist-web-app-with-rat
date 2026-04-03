import { useState } from 'react'

interface StarRatingProps {
  rating: number | null
  onRate: (rating: number) => void
  readonly?: boolean
}

export function StarRating({ rating, onRate, readonly = false }: StarRatingProps) {
  const [hover, setHover] = useState(0)
  const [focused, setFocused] = useState(0)

  const handleKeyDown = (e: React.KeyboardEvent, star: number) => {
    if (readonly) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onRate(star)
    } else if (e.key === 'ArrowRight' && star < 5) {
      e.preventDefault()
      const next = document.querySelector(`[data-star="${star + 1}"]`) as HTMLElement
      next?.focus()
    } else if (e.key === 'ArrowLeft' && star > 1) {
      e.preventDefault()
      const prev = document.querySelector(`[data-star="${star - 1}"]`) as HTMLElement
      prev?.focus()
    }
  }

  return (
    <div className="flex gap-1" role="group" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map(star => {
        const filled = star <= (hover || focused || rating || 0)
        return (
          <button
            key={star}
            type="button"
            data-star={star}
            tabIndex={0}
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            className={`text-2xl transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none rounded ${
              readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
            } ${filled ? 'text-yellow-400' : 'text-slate-600'}`}
            onClick={() => !readonly && onRate(star)}
            onMouseEnter={() => !readonly && setHover(star)}
            onMouseLeave={() => !readonly && setHover(0)}
            onFocus={() => !readonly && setFocused(star)}
            onBlur={() => !readonly && setFocused(0)}
            onKeyDown={(e) => handleKeyDown(e, star)}
            disabled={readonly}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
