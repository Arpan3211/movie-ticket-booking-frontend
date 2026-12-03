import PortalLayout from '@/shared/layouts/PortalLayout'

const NAV = [{ to: '/owner', label: 'Overview', end: true }]

export default function OwnerLayout() {
  return <PortalLayout portal="owner" title="Theatre Owner" nav={NAV} />
}
