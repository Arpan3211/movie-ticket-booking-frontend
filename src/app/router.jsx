import { createBrowserRouter } from 'react-router'
import { userRoutes } from '@/modules/user/routes'
import { authRoutes } from '@/modules/auth'
import { adminRoutes } from '@/modules/admin/routes'
import { ownerRoutes } from '@/modules/owner/routes'

// Each role owns its routes; this file only composes them.
export const router = createBrowserRouter([...userRoutes, ...authRoutes, ...adminRoutes, ...ownerRoutes])
