import OwnerLayout from './layouts/OwnerLayout'
import OwnerDashboard from './pages/OwnerDashboard'
import NotFound from '@/shared/components/NotFound'
import { RequireAuth, RequireRole } from '@/modules/auth'
import { ROLES } from '@/shared/constants/roles'

// Theatre owner portal, served at "/owner" and only for OWNER accounts
export const ownerRoutes = [
  {
    path: '/owner',
    element: <RequireAuth />,
    children: [
      {
        element: <RequireRole roles={[ROLES.OWNER]} />,
        children: [
          {
            element: <OwnerLayout />,
            children: [
              { index: true, element: <OwnerDashboard /> },
              { path: '*', element: <NotFound /> },
            ],
          },
        ],
      },
    ],
  },
]
