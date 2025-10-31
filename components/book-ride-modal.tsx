"use client"

import type React from "react"
import { useState } from "react"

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

interface BookRideModalProps {
  ride: Ride
  onClose: () => void
}

export default function BookRideModal({ ride, onClose }: BookRideModalProps) {
  const [seats, setSeats] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const totalPrice = seats * ride.pricePerSeat

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      console.log(`Booked ${seats} seat(s) for ride ${ride.id}`)
      setIsLoading(false)
      onClose()
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Confirm Booking</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900 text-2xl leading-none">
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Route</p>
              <p className="font-bold text-gray-900">
                {ride.from} → {ride.to}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                <p className="font-bold text-gray-900">
                  {ride.date} at {ride.time}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Driver</p>
                <p className="font-bold text-gray-900">{ride.driverName}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Car</p>
                <p className="font-bold text-gray-900">{ride.carModel}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Plate</p>
                <p className="font-bold text-gray-900">{ride.carPlate}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-b border-gray-200 py-4">
            <label className="block text-sm font-medium text-gray-900 mb-3">Number of Seats</label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSeats(Math.max(1, seats - 1))}
                disabled={seats === 1}
                className="w-10 h-10 border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                −
              </button>
              <span className="text-2xl font-bold text-gray-900 w-8 text-center">{seats}</span>
              <button
                type="button"
                onClick={() => setSeats(Math.min(ride.availableSeats, seats + 1))}
                disabled={seats === ride.availableSeats}
                className="w-10 h-10 border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                +
              </button>
              <span className="text-sm text-gray-600 ml-auto">
                Max: {ride.availableSeats} seat{ride.availableSeats !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                ₹{ride.pricePerSeat} × {seats} seat{seats !== 1 ? "s" : ""}
              </span>
              <span className="text-gray-900 font-medium">₹{seats * ride.pricePerSeat}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
              <span>Total</span>
              <span className="text-blue-600">₹{totalPrice}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2.5 bg-gray-100 text-gray-900 rounded-lg font-medium border border-gray-200 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleBook}
              disabled={isLoading}
              className="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
