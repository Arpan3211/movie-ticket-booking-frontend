import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="denied">
      <h1>404</h1>
      <p className="muted">We couldn&apos;t find that page.</p>
      <Link className="btn" to="/">
        Back to movies
      </Link>
    </div>
  )
}
