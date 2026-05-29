import { connectDB } from '@/lib/mongodb'
import { Trip } from '@/models/Trip'
import { NextResponse } from 'next/server'

export async function GET() {
  await connectDB()
  const trips = await Trip.find().sort({ date: -1 })
  return NextResponse.json(trips)
}

export async function POST(req) {
    await connectDB()
    const { city, country, date, photo, description } = await req.json()
  
    if (!city || !photo) {
      return NextResponse.json(
        { message: 'Город и фото — обязательны' },
        { status: 400 }
      )
    }
  
    const newTrip = await Trip.create({ city, country, date, photo, description })
    return NextResponse.json(newTrip, { status: 201 })
  }
