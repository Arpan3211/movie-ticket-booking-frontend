import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { adminListMovies } from '@/modules/admin/api/movies'
import { listUsers } from '@/modules/admin/api/users'
import { useAuth } from '@/modules/auth'
import { PageHeader, StatCard } from '@/shared/components/ui'
import { formatDate } from '@/shared/lib/format'

const total = (q) => q.data?.data.pagination.total

export default function AdminDashboard() {
  const { user } = useAuth()

  const allMovies = useQuery({ queryKey: ['admin-movies', 'count-all'], queryFn: () => adminListMovies({ limit: 1 }) })
  const activeMovies = useQuery({ queryKey: ['admin-movies', 'count-active'], queryFn: () => adminListMovies({ limit: 1, isActive: 'true' }) })
  const recent = useQuery({ queryKey: ['admin-movies', 'recent'], queryFn: () => adminListMovies({ limit: 5 }) })
  const users = useQuery({ queryKey: ['users'], queryFn: listUsers })

  const userList = users.data?.data.users ?? []
  const countRole = (role) => userList.filter((u) => u.role === role).length

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.name.split(' ')[0]}`}
        subtitle="Platform overview"
        actions={
          <Link to="/admin/movies/new" className="btn">
            + Add movie
          </Link>
        }
      />

      <div className="stats">
        <StatCard label="Movies" value={total(allMovies)} hint={`${total(activeMovies) ?? '–'} active`} />
        <StatCard label="Users" value={users.data ? userList.length : undefined} hint={`${countRole('USER')} moviegoers`} />
        <StatCard label="Theatre owners" value={users.data ? countRole('OWNER') : undefined} />
        <StatCard label="Admins" value={users.data ? countRole('ADMIN') : undefined} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Recently added movies</h2>
          <Link to="/admin/movies">View all</Link>
        </div>
        {recent.data?.data.movies.length === 0 && <p className="muted">No movies yet. Add your first one.</p>}
        <ul className="list">
          {recent.data?.data.movies.map((m) => (
            <li key={m.id}>
              <Link to={`/admin/movies/${m.id}/edit`}>{m.title}</Link>
              <span className="muted">
                {m.genres.join(', ')} · {formatDate(m.releaseDate)}
              </span>
              <span className={m.isActive ? 'badge badge-ok' : 'badge'}>{m.isActive ? 'Active' : 'Archived'}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
