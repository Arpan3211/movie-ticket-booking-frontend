import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import AdminMovies from './pages/AdminMovies'
import MovieFormPage from './pages/MovieForm'
import AdminUsers from './pages/AdminUsers'
import AdminSystem from './pages/AdminSystem'
import NotFound from '@/shared/components/NotFound'
import { RequireAuth, RequireRole } from '@/modules/auth'
import { ROLES } from '@/shared/constants/roles'

// Admin portal, served at "/admin" and only for ADMIN accounts
export const adminRoutes = [
  {
    path: '/admin',
    element: <RequireAuth />,
    children: [
      {
        element: <RequireRole roles={[ROLES.ADMIN]} />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboard /> },
              { path: 'movies', element: <AdminMovies /> },
              { path: 'movies/new', element: <MovieFormPage /> },
              { path: 'movies/:id/edit', element: <MovieFormPage /> },
              { path: 'users', element: <AdminUsers /> },
              { path: 'system', element: <AdminSystem /> },
              { path: '*', element: <NotFound /> },
            ],
          },
        ],
      },
    ],
  },
]
