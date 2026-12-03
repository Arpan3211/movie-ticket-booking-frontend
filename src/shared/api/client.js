import axios from 'axios'

// The access token lives in memory only (not localStorage), so XSS can't read
// a long-lived credential. The refresh token is an httpOnly cookie that the
// browser sends to /auth endpoints; on page load we use it to get a new
// access token (see AuthContext).
let accessToken = null
let onAuthFailure = () => {}

export const setAccessToken = (token) => {
  accessToken = token
}

// AuthContext registers a callback to run when the session can't be recovered
export const setAuthFailureHandler = (handler) => {
  onAuthFailure = handler
}

export class ApiError extends Error {
  constructor(message, { status, data } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }

  // Server validation errors look like [{ field: "body.email", message }]
  get fieldErrors() {
    const out = {}
    for (const e of this.data?.errors ?? []) {
      const key = e.field?.replace(/^(body|query|params)\./, '')
      if (key && !out[key]) out[key] = e.message
    }
    return out
  }
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  timeout: 15000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

const toApiError = (error) => {
  const status = error.response?.status
  const data = error.response?.data
  const message =
    data?.message ?? (error.request ? 'Network error. Is the server running?' : error.message)
  return new ApiError(message, { status, data })
}

apiClient.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

// --- Silent refresh -------------------------------------------------------
// Refresh tokens are single-use on the server: using one twice is treated as
// theft and logs the user out everywhere. So every caller must share ONE
// in-flight refresh request.
let refreshPromise = null

export const refreshSession = () => {
  refreshPromise ??= apiClient
    .post('/auth/refresh', undefined, { skipAuthRefresh: true })
    .then((res) => {
      setAccessToken(res.data.accessToken)
      return res.data
    })
    .finally(() => {
      refreshPromise = null
    })
  return refreshPromise
}

apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { config, response } = error

    const canRetry =
      response?.status === 401 && config && !config.skipAuthRefresh && !config._retried

    if (!canRetry) return Promise.reject(toApiError(error))

    config._retried = true

    try {
      await refreshSession()
    } catch (refreshError) {
      setAccessToken(null)
      onAuthFailure()
      return Promise.reject(refreshError)
    }

    // Retry once with the new access token (request interceptor re-attaches it)
    return apiClient(config)
  },
)
