import Link from 'next/link'

export default function TripCard({ trip }) {
  return (
    <Link href={`/trip/${trip._id}`}>
      <div className="p-4 border rounded shadow-md bg-white hover:shadow-lg hover:scale-[1.01] transition cursor-pointer">
        <img
          src={trip.photo}
          alt={trip.city}
          className="w-full h-48 object-cover rounded"
        />
        <div className="mt-3">
          <h2 className="text-lg font-semibold">{trip.city}</h2>
          {trip.country && (
            <p className="text-gray-600">{trip.country}</p>
          )}
          {trip.date && (
            <p className="text-sm text-gray-500">
              {new Date(trip.date).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
