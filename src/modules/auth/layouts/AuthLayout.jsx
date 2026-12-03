import { Link, Outlet } from 'react-router'
import '../styles/auth.css'

// Bare layout for login/signup: no site header or footer
export default function AuthLayout() {
  return (
    <div className="app theme-dark auth-layout">
      <Link to="/" className="logo auth-logo">
        <span className="logo-mark">▶</span> MTB<span className="logo-sub">tickets</span>
      </Link>
      <Outlet />
    </div>
  )
}
