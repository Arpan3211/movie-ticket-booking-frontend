import { Link } from 'react-router'
import MoviePoster from '@/modules/user/components/MoviePoster'
import { formatDate, isReleased } from '@/shared/lib/format'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="movie-card-poster">
        <MoviePoster movie={movie} />
        <span className="cert">{movie.certificate}</span>
        {!isReleased(movie.releaseDate) && (
          <span className="soon">Releases {formatDate(movie.releaseDate, { day: 'numeric', month: 'short' })}</span>
        )}
      </div>
      <h3>{movie.title}</h3>
      <p className="muted">{movie.genres.slice(0, 3).join(' • ')}</p>
    </Link>
  )
}
