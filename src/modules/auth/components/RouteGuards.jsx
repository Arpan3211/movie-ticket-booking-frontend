import { Link, Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/modules/auth/context/AuthContext'
import { homeForRole } from '@/shared/constants/roles'
import { Spinner } from '@/shared/components/ui'

// Requires a signed-in user; remembers where they were headed
export function RequireAuth() {
  const { status, isAuthenticated } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <Spinner />
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

// Requires one of the given roles (mirrors the server's authorize())
export function RequireRole({ roles }) {
  const { user } = useAuth()

  if (!roles.includes(user?.role)) {
    return (
      <div className="denied">
        <h1>Access denied</h1>
        <p className="muted">Your account doesn&apos;t have access to this area.</p>
        <Link className="btn" to={homeForRole(user?.role)}>
          Go to my home
        </Link>
      </div>
    )
  }
  return <Outlet />
}

// Login/signup: signed-in users go to their own portal
export function GuestOnly() {
  const { status, isAuthenticated, user } = useAuth()

  if (status === 'loading') return <Spinner />
  if (isAuthenticated) return <Navigate to={homeForRole(user.role)} replace />
  return <Outlet />
}
