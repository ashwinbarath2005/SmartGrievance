import { useState } from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ value, onChange, readOnly = false, size = 22 }) {
  const [hover, setHover] = useState(0)
  const display = hover || value

  return (
    <div className="flex items-center gap-1" role={readOnly ? undefined : 'radiogroup'} aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={readOnly}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          onMouseEnter={() => !readOnly && setHover(n)}
          onMouseLeave={() => !readOnly && setHover(0)}
          onClick={() => !readOnly && onChange?.(n)}
          className={`transition-transform ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
        >
          <Star size={size} className={n <= display ? 'fill-amber-400 text-amber-400' : 'text-ink-300 dark:text-ink-600'} />
        </button>
      ))}
    </div>
  )
}
