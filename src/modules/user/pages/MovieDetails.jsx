import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getMovie } from '@/modules/user/api/movies'
import MoviePoster from '@/modules/user/components/MoviePoster'
import { Empty, Spinner } from '@/shared/components/ui'
import { formatDate, formatDuration, isReleased } from '@/shared/lib/format'

export default function MovieDetails() {
  const { id } = useParams()
  const { data, isPending, error } = useQuery({ queryKey: ['movie', id], queryFn: () => getMovie(id) })

  if (isPending) return <div className="container"><Spinner /></div>
  if (error)
    return (
      <div className="container">
        <Empty title={error.status === 404 ? 'Movie not found' : 'Something went wrong'}>
          <Link to="/">Back to movies</Link>
        </Empty>
      </div>
    )

  const movie = data.data.movie
  const released = isReleased(movie.releaseDate)

  return (
    <>
      <section className="details-hero">
        <div className="details-inner">
          <MoviePoster movie={movie} className="details-poster" />
          <div className="details-text">
            <h1>{movie.title}</h1>
            <div className="chips">
              <span className="chip chip-strong">{movie.certificate}</span>
              <span className="chip">{formatDuration(movie.durationMinutes)}</span>
              {movie.formats.map((f) => (
                <span key={f} className="chip">
                  {f}
                </span>
              ))}
            </div>
            <p className="muted">
              {movie.genres.join(' • ')} · {movie.languages.join(', ')}
            </p>
            <p className="muted">
              {released ? 'Released' : 'Releases'} {formatDate(movie.releaseDate)}
            </p>

            <div className="hero-actions">
              {/* Show times and seat selection arrive with the shows feature */}
              <button className="btn btn-lg" disabled>
                {released ? 'Show times coming soon' : 'Booking opens soon'}
              </button>
              {movie.trailerUrl && (
                <a href={movie.trailerUrl} target="_blank" rel="noreferrer" className="btn btn-lg btn-ghost">
                  Watch trailer
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container details-body">
        <h2>About the movie</h2>
        <p>{movie.description || 'No description available yet.'}</p>

        {movie.director && (
          <>
            <h2>Director</h2>
            <p>{movie.director}</p>
          </>
        )}
        {movie.cast.length > 0 && (
          <>
            <h2>Cast</h2>
            <div className="chips">
              {movie.cast.map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}
