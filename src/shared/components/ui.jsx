export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

export function StatCard({ label, value, hint }) {
  return (
    <div className="stat-card">
      <span className="muted">{label}</span>
      <strong>{value ?? '–'}</strong>
      {hint && <small className="muted">{hint}</small>}
    </div>
  )
}

export function Empty({ title, children }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {children && <p className="muted">{children}</p>}
    </div>
  )
}

export const Spinner = ({ label = 'Loading…' }) => <p className="muted loading">{label}</p>
