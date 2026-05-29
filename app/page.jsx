import TripForm from '@/components/TripForm'
import TripCard from '@/components/TripCard'

async function getTrips() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

  const res = await fetch(`${baseUrl}/api/trips`, {
    cache: 'no-store',
  })

  if (!res.ok) {
    return []
  }

  return res.json()
}

export default async function HomePage() {
  const trips = await getTrips()

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <div className="badge-soft">Travel Gallery</div>
          <h1>Photo Travel Gallery</h1>
          <p>
            Save your trips, upload photos, describe travel memories and open
            each trip as a separate detail page.
          </p>
        </div>

        <div className="hero-card">
          <span>Total trips</span>
          <strong>{trips.length}</strong>
          <p>Saved travel stories</p>
        </div>
      </section>

      <section className="section-card">
        <div className="section-header">
          <div>
            <span className="eyebrow">New memory</span>
            <h2>Add a trip</h2>
          </div>
          <p>Fill in the form and attach a travel photo.</p>
        </div>

        <TripForm />
      </section>

      <section className="gallery-section">
        <div className="section-header">
          <div>
            <span className="eyebrow">Gallery</span>
            <h2>Saved trips</h2>
          </div>
          <p>Click any card to open trip details.</p>
        </div>

        {trips.length === 0 ? (
          <div className="empty-state">
            No trips yet. Add your first travel memory above.
          </div>
        ) : (
          <div className="trip-grid">
            {trips.map((trip) => (
              <TripCard key={trip._id} trip={trip} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}