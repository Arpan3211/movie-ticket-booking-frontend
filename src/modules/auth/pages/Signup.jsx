import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/modules/auth/context/AuthContext'
import { signup } from '@/modules/auth/api/auth'
import Field from '@/shared/components/Field'
import AuthShell from '@/modules/auth/pages/AuthShell'

export default function Signup() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  // The API's signup doesn't issue tokens, so log in right after registering
  const mutation = useMutation({
    mutationFn: async (values) => {
      await signup(values)
      await login({ email: values.email, password: values.password })
    },
    onSuccess: () => navigate('/', { replace: true }),
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const fieldErrors = mutation.error?.fieldErrors ?? {}

  return (
    <AuthShell title="Create your account" subtitle="Pick your seats and get e-tickets in seconds.">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          mutation.mutate(form)
        }}
      >
        <Field label="Full name" autoComplete="name" required minLength={2} maxLength={50} value={form.name} onChange={set('name')} error={fieldErrors.name} />
        <Field label="Email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} error={fieldErrors.email} />
        <Field label="Password" type="password" autoComplete="new-password" required minLength={8} hint="At least 8 characters" value={form.password} onChange={set('password')} error={fieldErrors.password} />
        {mutation.isError && !Object.keys(fieldErrors).length && <p className="error">{mutation.error.message}</p>}
        <button className="btn btn-block" disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating account…' : 'Sign up'}
        </button>
        <p className="muted center">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </AuthShell>
  )
}
