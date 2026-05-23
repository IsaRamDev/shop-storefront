/**
 * Renders a star rating row.
 * @param {{ rate: number, count: number, small?: boolean }} props
 */
export default function StarRating({ rate, count, small = false }) {
  const full  = Math.floor(rate)
  const half  = rate - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const size  = small ? 12 : 14

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={`f${i}`} type="full" size={size} />
        ))}
        {half && <Star type="half" size={size} />}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e${i}`} type="empty" size={size} />
        ))}
      </div>
      {count != null && (
        <span className={`text-ink-muted font-mono ${small ? 'text-[10px]' : 'text-xs'}`}>
          ({count})
        </span>
      )}
    </div>
  )
}

function Star({ type, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {type === 'full' && (
        <polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="#c4622d" stroke="#c4622d" strokeWidth="1"
        />
      )}
      {type === 'half' && (
        <>
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#c4622d" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polygon
            points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
            fill="url(#half)" stroke="#c4622d" strokeWidth="1"
          />
        </>
      )}
      {type === 'empty' && (
        <polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="none" stroke="#b5ada4" strokeWidth="1.5"
        />
      )}
    </svg>
  )
}
