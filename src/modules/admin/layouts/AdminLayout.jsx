import PortalLayout from '@/shared/layouts/PortalLayout'

const NAV = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/movies', label: 'Movies' },
  { to: '/admin/users', label: 'Users & roles' },
  { to: '/admin/system', label: 'System status' },
]

export default function AdminLayout() {
  return <PortalLayout portal="admin" title="Admin" nav={NAV} />
}
