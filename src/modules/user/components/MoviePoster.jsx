import { useState } from 'react'

// Deterministic colour per title, used when there is no (working) poster image
const hueFor = (title) => [...title].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 360

export default function MoviePoster({ movie, className = '' }) {
  const [failed, setFailed] = useState(false)
  const hue = hueFor(movie.title)

  if (movie.posterUrl && !failed) {
    return (
      <img
        className={`poster ${className}`}
        src={movie.posterUrl}
        alt={`${movie.title} poster`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div
      className={`poster poster-fallback ${className}`}
      style={{ background: `linear-gradient(160deg, hsl(${hue} 60% 38%), hsl(${(hue + 50) % 360} 55% 18%))` }}
      role="img"
      aria-label={`${movie.title} poster`}
    >
      <span>{movie.title}</span>
    </div>
  )
}
