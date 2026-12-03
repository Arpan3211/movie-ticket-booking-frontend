import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/modules/auth/context/AuthContext'
import { homeForRole } from '@/shared/constants/roles'
import Field from '@/shared/components/Field'
import AuthShell from '@/modules/auth/pages/AuthShell'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })

  const mutation = useMutation({
    mutationFn: login,
    // Send them back where they were going, otherwise to their own portal
    onSuccess: (user) => navigate(location.state?.from?.pathname ?? homeForRole(user.role), { replace: true }),
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const fieldErrors = mutation.error?.fieldErrors ?? {}

  return (
    <AuthShell title="Welcome back" subtitle="Log in to book seats and manage your tickets.">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          mutation.mutate(form)
        }}
      >
        <Field label="Email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} error={fieldErrors.email} />
        <Field label="Password" type="password" autoComplete="current-password" required value={form.password} onChange={set('password')} error={fieldErrors.password} />
        {mutation.isError && !Object.keys(fieldErrors).length && <p className="error">{mutation.error.message}</p>}
        <button className="btn btn-block" disabled={mutation.isPending}>
          {mutation.isPending ? 'Logging in…' : 'Log in'}
        </button>
        <p className="muted center">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  )
}
