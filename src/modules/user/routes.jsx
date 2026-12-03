import UserLayout from './layouts/UserLayout'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Profile from './pages/Profile'
import NotFound from '@/shared/components/NotFound'
import { RequireAuth } from '@/modules/auth'

// Moviegoer-facing site, served at "/"
export const userRoutes = [
  {
    path: '/',
    element: <UserLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'movies/:id', element: <MovieDetails /> },
      { element: <RequireAuth />, children: [{ path: 'profile', element: <Profile /> }] },
      { path: '*', element: <NotFound /> },
    ],
  },
]
