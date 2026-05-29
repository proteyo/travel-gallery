import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connectDB } from '@/lib/mongodb'
import Trip from '@/models/Trip'

export async function generateMetadata({ params }) {
  const { id } = await params

  return {
    title: `Trip ${id}`,
  }
}

export default async function TripDetail({ params }) {
  const { id } = await params

  await connectDB()

  const trip = await Trip.findById(id).lean()

  if (!trip) {
    notFound()
  }

  return (
    <main className="detail-shell">
      <Link href="/" className="back-link">
        ← Back to gallery
      </Link>

      <section className="detail-hero">
        <div>
          <div className="badge-soft">Trip details</div>

          <h1>{trip.city || 'Untitled trip'}</h1>

          <p>
            {trip.country || 'Unknown country'} ·{' '}
            {trip.date
              ? new Date(trip.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : 'No date'}
          </p>
        </div>
      </section>

      <section className="detail-card">
        {trip.imageUrl ? (
          <img
            src={trip.imageUrl}
            alt={trip.city || 'Trip image'}
            className="detail-image"
          />
        ) : (
          <div className="empty-state">
            No image was uploaded for this trip.
          </div>
        )}

        <div className="detail-content">
          <div className="info-grid">
            <div>
              <span>City</span>
              <strong>{trip.city || 'No city'}</strong>
            </div>

            <div>
              <span>Country</span>
              <strong>{trip.country || 'No country'}</strong>
            </div>

            <div>
              <span>Date</span>
              <strong>
                {trip.date
                  ? new Date(trip.date).toLocaleDateString('en-US')
                  : 'No date'}
              </strong>
            </div>
          </div>

          <div className="description-box">
            <span>Description</span>
            <p>{trip.description || 'No description added.'}</p>
          </div>
        </div>
      </section>
    </main>
  )
}