import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import * as authApi from '@/modules/auth/api/auth'
import { refreshSession, setAccessToken, setAuthFailureHandler } from '@/shared/api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [user, setUser] = useState(null)
  // 'loading' while we try to restore a session from the refresh cookie
  const [status, setStatus] = useState('loading')

  const clearSession = useCallback(() => {
    setAccessToken(null)
    setUser(null)
    setStatus('unauthenticated')
    queryClient.clear()
  }, [queryClient])

  // Restore session on page load. refreshSession() is single-flight, so React
  // StrictMode's double effect in dev can't burn the one-time refresh token.
  useEffect(() => {
    let active = true
    refreshSession()
      .then((data) => {
        if (!active) return
        setUser(data.user)
        setStatus('authenticated')
      })
      .catch(() => {
        if (active) setStatus('unauthenticated')
      })
    return () => {
      active = false
    }
  }, [])

  // If a request's silent refresh fails (expired/revoked session), sign out
  useEffect(() => {
    setAuthFailureHandler(clearSession)
    return () => setAuthFailureHandler(() => {})
  }, [clearSession])

  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials)
    setAccessToken(res.data.accessToken)
    setUser(res.data.user)
    setStatus('authenticated')
    return res.data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const logoutAll = useCallback(async () => {
    try {
      await authApi.logoutAll()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo(
    () => ({ user, status, isAuthenticated: status === 'authenticated', login, logout, logoutAll }),
    [user, status, login, logout, logoutAll],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
