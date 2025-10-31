"use client"

import { useState } from "react"

interface BookedRide {
  id: string
  driverName: string
  from: string
  to: string
  date: string
  time: string
  seats: number
  totalPrice: number
  status: "upcoming" | "completed" | "cancelled"
}

export default function BookedRides() {
  const [rides] = useState<BookedRide[]>([
    {
      id: "b1",
      driverName: "John Doe",
      from: "Downtown",
      to: "Airport",
      date: "2024-10-29",
      time: "14:30",
      seats: 2,
      totalPrice: 90,
      status: "upcoming",
    },
    {
      id: "b2",
      driverName: "Jane Smith",
      from: "City Center",
      to: "University",
      date: "2024-10-28",
      time: "16:00",
      seats: 1,
      totalPrice: 25,
      status: "completed",
    },
  ])

  return (
    <div className="space-y-4">
      {rides.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center py-12">
          <p className="text-gray-600 mb-4">No bookings yet</p>
          <p className="text-sm text-gray-500">Search and book a ride to get started</p>
        </div>
      ) : (
        rides.map((ride) => (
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

                <div className="flex gap-6 text-sm">
                  <span className="text-gray-600">
                    Driver: <span className="font-medium text-gray-900">{ride.driverName}</span>
                  </span>
                  <span className="text-gray-600">
                    Seats: <span className="font-medium text-gray-900">{ride.seats}</span>
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600 mb-3">₹{ride.totalPrice}</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    ride.status === "upcoming"
                      ? "bg-blue-100 text-blue-700"
                      : ride.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {ride.status === "upcoming" && "Upcoming"}
                  {ride.status === "completed" && "Completed"}
                  {ride.status === "cancelled" && "Cancelled"}
                </span>
                {ride.status === "completed" && (
                  <button className="block mt-3 text-blue-600 hover:underline text-sm font-medium">Rate Driver</button>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
