import { useAuth } from '@/modules/auth'
import { PageHeader } from '@/shared/components/ui'

// Theatre, show and booking features are not built yet, so this page says so
// instead of showing placeholder numbers.
const UPCOMING = [
  { title: 'Theatres & screens', text: 'Add your theatres, screens and seat layouts. New theatres go live after admin approval.' },
  { title: 'Shows & pricing', text: 'Schedule shows and set ticket prices per seat category (regular, premium, recliner).' },
  { title: 'Bookings', text: 'See who has booked each show, seat by seat.' },
  { title: 'Sales & occupancy', text: 'Revenue, how full your shows are, and your busiest times.' },
]

export default function OwnerDashboard() {
  const { user } = useAuth()

  return (
    <>
      <PageHeader title={`Welcome, ${user.name.split(' ')[0]}`} subtitle="Your theatre owner portal." />

      <div className="notice">
        <strong>Your account is ready.</strong> The tools below are being built and will appear here as they are released.
      </div>

      <div className="feature-grid">
        {UPCOMING.map((f) => (
          <div key={f.title} className="feature">
            <span className="badge">Coming soon</span>
            <h3>{f.title}</h3>
            <p className="muted">{f.text}</p>
          </div>
        ))}
      </div>
    </>
  )
}
