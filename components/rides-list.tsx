"use client"

import { useState } from "react"

interface Ride {
  id: string
  from: string
  to: string
  date: string
  time: string
  seats: number
  price: number
  passengers: number
  status: "active" | "completed"
}

interface RidesListProps {
  status: "active" | "completed"
}

export default function RidesList({ status }: RidesListProps) {
  const [rides] = useState<Ride[]>([
    {
      id: "1",
      from: "Downtown",
      to: "Airport",
      date: "2024-10-29",
      time: "14:30",
      seats: 4,
      price: 45,
      passengers: 2,
      status: "active",
    },
    {
      id: "2",
      from: "City Center",
      to: "University",
      date: "2024-10-29",
      time: "16:00",
      seats: 3,
      price: 25,
      passengers: 1,
      status: "active",
    },
    {
      id: "3",
      from: "Mall",
      to: "Residential Area",
      date: "2024-10-28",
      time: "18:30",
      seats: 4,
      price: 35,
      passengers: 3,
      status: "completed",
    },
  ])

  const filteredRides = rides.filter((ride) => ride.status === status)

  return (
    <div className="space-y-4">
      {filteredRides.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center py-12">
          <p className="text-gray-600 mb-4">No {status} rides</p>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Post a Ride
          </button>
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
                    <p className="text-sm text-gray-600">
                      {ride.date} at {ride.time}
                    </p>
                  </div>
                  <span className="text-2xl">→</span>
                  <div>
                    <p className="font-bold text-gray-900">{ride.to}</p>
                    <p className="text-sm text-gray-600">{ride.seats} seats available</p>
                  </div>
                </div>
                <div className="flex gap-6 text-sm">
                  <span className="text-gray-600">
                    <span className="font-medium text-gray-900">{ride.passengers}</span> passenger
                    {ride.passengers !== 1 ? "s" : ""}
                  </span>
                  <span className="text-green-600 font-medium">₹{ride.price}</span>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {status === "active" ? "Active" : "Completed"}
                </span>
                <button className="block mt-3 text-blue-600 hover:underline text-sm font-medium">
                  {status === "active" ? "View Details" : "View Receipt"}
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
