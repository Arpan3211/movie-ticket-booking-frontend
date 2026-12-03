// Public surface of the auth module: other modules import only from here
export { AuthProvider, useAuth } from './context/AuthContext'
export { RequireAuth, RequireRole, GuestOnly } from './components/RouteGuards'
export { authRoutes } from './routes'
export { getMe, logoutAll } from './api/auth'
