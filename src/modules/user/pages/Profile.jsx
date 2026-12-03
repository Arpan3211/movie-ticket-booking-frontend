import { useQuery } from '@tanstack/react-query'
import { getMe, useAuth } from '@/modules/auth'
import { PageHeader } from '@/shared/components/ui'
import { formatDate } from '@/shared/lib/format'

export default function Profile() {
  const { user: sessionUser, logoutAll } = useAuth()

  // Fresh copy from the API; also exercises authenticated requests + silent refresh
  const { data, error } = useQuery({ queryKey: ['me'], queryFn: getMe })
  const user = data?.data.user ?? sessionUser

  return (
    <div className="container narrow">
      <PageHeader title="My profile" subtitle="Your account details." />
      {error && <p className="error">{error.message}</p>}
      <div className="panel">
        <dl className="profile">
          <dt>Name</dt>
          <dd>{user.name}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Account type</dt>
          <dd>
            <span className="badge">{user.role}</span>
          </dd>
          <dt>Member since</dt>
          <dd>{formatDate(user.createdAt)}</dd>
        </dl>
        <button className="btn btn-ghost" onClick={logoutAll}>
          Log out of all devices
        </button>
      </div>
    </div>
  )
}
