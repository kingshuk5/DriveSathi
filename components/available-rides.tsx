"use client"

import { useState } from "react"
import BookRideModal from "./book-ride-modal"

interface Ride {
  id: string
  driverName: string
  driverRating: number
  from: string
  to: string
  date: string
  time: string
  availableSeats: number
  pricePerSeat: number
  carModel: string
  carPlate: string
}

interface AvailableRidesProps {
  searchParams: {
    from: string
    to: string
    date: string
  }
}

export default function AvailableRides({ searchParams }: AvailableRidesProps) {
  const [rides] = useState<Ride[]>([
    {
      id: "1",
      driverName: "John Doe",
      driverRating: 4.8,
      from: "Downtown",
      to: "Airport",
      date: "2024-10-29",
      time: "14:30",
      availableSeats: 2,
      pricePerSeat: 45,
      carModel: "Toyota Camry",
      carPlate: "ABC-1234",
    },
    {
      id: "2",
      driverName: "Jane Smith",
      driverRating: 4.6,
      from: "City Center",
      to: "University",
      date: "2024-10-29",
      time: "16:00",
      availableSeats: 1,
      pricePerSeat: 25,
      carModel: "Honda Civic",
      carPlate: "XYZ-5678",
    },
    {
      id: "3",
      driverName: "Bob Johnson",
      driverRating: 4.9,
      from: "Mall",
      to: "Residential Area",
      date: "2024-10-29",
      time: "18:30",
      availableSeats: 3,
      pricePerSeat: 35,
      carModel: "Hyundai Elantra",
      carPlate: "DEF-9012",
    },
  ])

  const [selectedRide, setSelectedRide] = useState<Ride | null>(null)

  const filteredRides =
    searchParams.from && searchParams.to && searchParams.date
      ? rides.filter(
          (ride) =>
            ride.from.toLowerCase().includes(searchParams.from.toLowerCase()) &&
            ride.to.toLowerCase().includes(searchParams.to.toLowerCase()) &&
            ride.date === searchParams.date,
        )
      : rides

  return (
    <>
      <div className="space-y-4">
        {filteredRides.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center py-12">
            <p className="text-gray-600 mb-4">No rides found matching your search</p>
            <p className="text-sm text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          filteredRides.map((ride) => (
            <div
              key={ride.id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div>
                      <p className="font-bold text-gray-900">{ride.from}</p>
                      <p className="text-sm text-gray-600">{ride.time}</p>
                    </div>
                    <span className="text-2xl">→</span>
                    <div>
                      <p className="font-bold text-gray-900">{ride.to}</p>
                      <p className="text-sm text-gray-600">{ride.date}</p>
                    </div>
                  </div>

                  <div className="flex gap-6 text-sm mb-3">
                    <span className="text-gray-600">
                      <span className="font-medium text-gray-900">{ride.driverName}</span>
                    </span>
                    <span className="text-green-600">★ {ride.driverRating}</span>
                    <span className="text-gray-600">{ride.carModel}</span>
                    <span className="text-gray-500">{ride.carPlate}</span>
                  </div>

                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-gray-900">{ride.availableSeats}</span> seat
                    {ride.availableSeats !== 1 ? "s" : ""} available
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600 mb-3">₹{ride.pricePerSeat}</p>
                  <button
                    onClick={() => setSelectedRide(ride)}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedRide && <BookRideModal ride={selectedRide} onClose={() => setSelectedRide(null)} />}
    </>
  )
}
