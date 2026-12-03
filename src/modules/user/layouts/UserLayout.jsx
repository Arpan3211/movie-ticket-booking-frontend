import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '@/modules/auth'
import { ROLES, homeForRole } from '@/shared/constants/roles'
import '../styles/user.css'

export default function PublicLayout() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const submitSearch = (e) => {
    e.preventDefault()
    navigate(search.trim() ? `/?q=${encodeURIComponent(search.trim())}` : '/')
  }

  return (
    <div className="app theme-dark">
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="logo">
            <span className="logo-mark">▶</span> MTB<span className="logo-sub">tickets</span>
          </Link>

          <form className="search" onSubmit={submitSearch} role="search">
            <input
              type="search"
              placeholder="Search for movies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search movies"
            />
          </form>

          <nav className="site-nav">
            <NavLink to="/" end>
              Movies
            </NavLink>
            {isAuthenticated && user.role !== ROLES.USER && (
              <NavLink to={homeForRole(user.role)} className="portal-link">
                {user.role === ROLES.ADMIN ? 'Admin panel' : 'Owner portal'}
              </NavLink>
            )}
          </nav>

          <div className="site-account">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="avatar" title="My profile">
                  {user.name.charAt(0).toUpperCase()}
                </Link>
                <button
                  className="btn btn-ghost"
                  onClick={async () => {
                    await logout()
                    navigate('/login')
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Log in
                </Link>
                <Link to="/signup" className="btn">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <strong>MTB</strong> · Pick your seat. Keep your seat.
        </div>
        <small className="muted">Seats are held for 10 minutes while you pay.</small>
      </footer>
    </div>
  )
}
