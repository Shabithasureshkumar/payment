import { Star } from 'lucide-react'

interface StarRatingProps {
  /** Rating out of `max`, e.g. 4.8. */
  value: number
  max?: number
  className?: string
}

/** Five-star rating strip. The numeric value stays available to screen readers. */
export function StarRating({ value, max = 5, className }: StarRatingProps) {
  return (
    <span
      className={`flex items-center gap-[3px] ${className ?? ''}`}
      role="img"
      aria-label={`Rated ${value} out of ${max}`}
    >
      {Array.from({ length: max }, (_, index) => (
        <Star
          key={index}
          className={`size-3 ${index < Math.round(value) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
          strokeWidth={1}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}
