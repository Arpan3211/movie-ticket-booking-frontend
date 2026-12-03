import { useState } from 'react'
import { Link } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminListMovies, archiveMovie, updateMovie } from '@/modules/admin/api/movies'
import { Empty, PageHeader, Spinner } from '@/shared/components/ui'
import { formatDate, formatDuration } from '@/shared/lib/format'

export default function AdminMovies() {
  const queryClient = useQueryClient()
  const [q, setQ] = useState('')
  const [isActive, setIsActive] = useState('')
  const [page, setPage] = useState(1)

  const params = { page, limit: 10, q: q || undefined, isActive: isActive || undefined }
  const { data, isPending, error } = useQuery({
    queryKey: ['admin-movies', 'list', params],
    queryFn: () => adminListMovies(params),
    placeholderData: (prev) => prev,
  })

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-movies'] })
    queryClient.invalidateQueries({ queryKey: ['movies'] })
  }
  const archive = useMutation({ mutationFn: archiveMovie, onSuccess: refresh })
  const restore = useMutation({ mutationFn: (id) => updateMovie({ id, isActive: true }), onSuccess: refresh })
  const actionError = archive.error ?? restore.error

  const movies = data?.data.movies ?? []
  const pagination = data?.data.pagination

  return (
    <>
      <PageHeader
        title="Movies"
        subtitle="Manage the catalogue shown to moviegoers."
        actions={
          <Link to="/admin/movies/new" className="btn">
            + Add movie
          </Link>
        }
      />

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by title"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setPage(1)
          }}
          aria-label="Search by title"
        />
        <select
          value={isActive}
          onChange={(e) => {
            setIsActive(e.target.value)
            setPage(1)
          }}
          aria-label="Status"
        >
          <option value="">All statuses</option>
          <option value="true">Active</option>
          <option value="false">Archived</option>
        </select>
      </div>

      {isPending && <Spinner />}
      {error && <p className="error">{error.message}</p>}
      {actionError && <p className="error">{actionError.message}</p>}
      {data && movies.length === 0 && <Empty title="No movies found">Try a different search, or add a movie.</Empty>}

      {movies.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Genres</th>
                <th>Languages</th>
                <th>Duration</th>
                <th>Release</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {movies.map((m) => (
                <tr key={m.id} className={m.isActive ? '' : 'row-muted'}>
                  <td>
                    <strong>{m.title}</strong> <span className="chip">{m.certificate}</span>
                  </td>
                  <td>{m.genres.join(', ')}</td>
                  <td>{m.languages.join(', ')}</td>
                  <td>{formatDuration(m.durationMinutes)}</td>
                  <td>{formatDate(m.releaseDate)}</td>
                  <td>
                    <span className={m.isActive ? 'badge badge-ok' : 'badge'}>{m.isActive ? 'Active' : 'Archived'}</span>
                  </td>
                  <td className="row-actions">
                    <Link to={`/admin/movies/${m.id}/edit`}>Edit</Link>
                    {m.isActive ? (
                      <button
                        className="link-btn danger"
                        disabled={archive.isPending}
                        onClick={() => window.confirm(`Archive “${m.title}”? It will be hidden from moviegoers.`) && archive.mutate(m.id)}
                      >
                        Archive
                      </button>
                    ) : (
                      <button className="link-btn" disabled={restore.isPending} onClick={() => restore.mutate(m.id)}>
                        Restore
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pagination && pagination.pages > 1 && (
        <div className="pager">
          <button className="btn btn-ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            ← Previous
          </button>
          <span className="muted">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button className="btn btn-ghost" disabled={page >= pagination.pages} onClick={() => setPage((p) => p + 1)}>
            Next →
          </button>
        </div>
      )}
    </>
  )
}
