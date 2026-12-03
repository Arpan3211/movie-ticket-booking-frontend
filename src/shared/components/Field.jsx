// Labelled form control. `as` can be 'input' (default), 'textarea' or 'select'.
export default function Field({ label, error, hint, as: Tag = 'input', className = '', children, ...props }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label">{label}</span>
      <Tag aria-invalid={Boolean(error)} {...props}>
        {children}
      </Tag>
      {hint && !error && <small className="muted">{hint}</small>}
      {error && <small className="error">{error}</small>}
    </label>
  )
}
