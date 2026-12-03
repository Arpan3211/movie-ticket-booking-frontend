import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '@/modules/auth'
import '../styles/portal.css'

// Shared shell for the admin and owner portals (sidebar + top bar).
// `portal` drives the accent colour via data-portal in the stylesheet.
export default function PortalLayout({ portal, title, nav }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  return (
    <div className="app theme-light portal" data-portal={portal}>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Link to={`/${portal}`} className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">▶</span> MTB<span className="logo-sub">{title}</span>
        </Link>

        <nav>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <Link to="/" className="muted">
            ← View public site
          </Link>
        </div>
      </aside>

      <div className="portal-body">
        <header className="topbar">
          <button className="btn btn-ghost menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            ☰
          </button>
          <span className="topbar-title">{title}</span>
          <div className="topbar-user">
            <span>{user.name}</span>
            <span className="badge">{user.role}</span>
            <button
              className="btn btn-ghost"
              onClick={async () => {
                await logout()
                navigate('/login')
              }}
            >
              Log out
            </button>
          </div>
        </header>
        <main className="portal-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
