import { Link, useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getMovieFilters, listMovies } from '@/modules/user/api/movies'
import MovieCard from '@/modules/user/components/MovieCard'
import MoviePoster from '@/modules/user/components/MoviePoster'
import { Empty, Spinner } from '@/shared/components/ui'
import { formatDuration } from '@/shared/lib/format'

const TABS = [
  { key: 'now_showing', label: 'Now showing' },
  { key: 'upcoming', label: 'Coming soon' },
]

export default function Home() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const language = params.get('language') ?? ''
  const genre = params.get('genre') ?? ''
  const status = params.get('tab') === 'upcoming' ? 'upcoming' : 'now_showing'

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const filters = useQuery({ queryKey: ['movie-filters'], queryFn: getMovieFilters, staleTime: 5 * 60_000 })
  const movies = useQuery({
    queryKey: ['movies', { q, language, genre, status }],
    queryFn: () => listMovies({ q: q || undefined, language: language || undefined, genre: genre || undefined, status, limit: 48 }),
    placeholderData: (prev) => prev,
  })

  const list = movies.data?.data.movies ?? []
  const hasFilters = q || language || genre
  // Hero features the newest released movie when nothing is being searched
  const featured = !hasFilters && status === 'now_showing' ? list[0] : null

  return (
    <>
      {featured && (
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <span className="pill">Now showing</span>
              <h1>{featured.title}</h1>
              <p className="muted">
                {featured.certificate} • {formatDuration(featured.durationMinutes)} • {featured.genres.join(', ')} •{' '}
                {featured.languages.join(', ')}
              </p>
              <p className="hero-desc">{featured.description}</p>
              <div className="hero-actions">
                <Link to={`/movies/${featured.id}`} className="btn btn-lg">
                  Book tickets
                </Link>
                {featured.trailerUrl && (
                  <a href={featured.trailerUrl} target="_blank" rel="noreferrer" className="btn btn-lg btn-ghost">
                    Watch trailer
                  </a>
                )}
              </div>
            </div>
            <MoviePoster movie={featured} className="hero-poster" />
          </div>
        </section>
      )}

      <section className="container">
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={status === t.key}
              className={status === t.key ? 'tab active' : 'tab'}
              onClick={() => update('tab', t.key === 'upcoming' ? 'upcoming' : '')}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="filters">
          <select value={language} onChange={(e) => update('language', e.target.value)} aria-label="Language">
            <option value="">All languages</option>
            {filters.data?.data.languages.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <select value={genre} onChange={(e) => update('genre', e.target.value)} aria-label="Genre">
            <option value="">All genres</option>
            {filters.data?.data.genres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          {hasFilters && (
            <button className="btn btn-ghost" onClick={() => setParams({ ...(status === 'upcoming' && { tab: 'upcoming' }) })}>
              Clear filters
            </button>
          )}
          {q && <span className="muted">Results for “{q}”</span>}
        </div>

        {movies.isPending && <Spinner label="Loading movies…" />}
        {movies.error && <p className="error">{movies.error.message}</p>}
        {movies.data && list.length === 0 && (
          <Empty title="No movies found">
            {hasFilters ? 'Try a different search or clear the filters.' : 'Nothing here yet. Check back soon.'}
          </Empty>
        )}
        <div className="movie-grid">
          {list.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </>
  )
}
