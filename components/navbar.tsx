"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [showProfileModal, setShowProfileModal] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (!user) return null

  return (
    <>
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            DriveSathi
          </Link>

          <div className="flex items-center gap-8">
            {user.role === "admin" && (
              <>
                <Link href="/admin/dashboard" className="hover:text-blue-100 transition">
                  Dashboard
                </Link>
                <Link href="/admin/users" className="hover:text-blue-100 transition">
                  Users
                </Link>
              </>
            )}

            {user.role === "driver" && (
              <>
                <Link href="/driver/dashboard" className="hover:text-blue-100 transition">
                  Dashboard
                </Link>
                <Link href="/driver/post-ride" className="hover:text-blue-100 transition">
                  Post Ride
                </Link>
              </>
            )}

            {user.role === "passenger" && (
              <>
                <Link href="/passenger/dashboard" className="hover:text-blue-100 transition">
                  Dashboard
                </Link>
                <Link href="/passenger/search" className="hover:text-blue-100 transition">
                  Search Rides
                </Link>
              </>
            )}

            <div className="flex items-center gap-4 border-l border-blue-400 pl-8">
              <button
                onClick={() => setShowProfileModal(true)}
                className="text-sm hover:text-blue-100 transition cursor-pointer font-medium"
              >
                {user.name}
              </button>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 hover:bg-gray-100 font-medium py-1 px-4 rounded text-sm transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
              <button onClick={() => setShowProfileModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
                ×
              </button>
            </div>

            <div className="space-y-3 text-gray-700">
              <div>
                <p className="text-sm font-medium text-gray-500">Name</p>
                <p className="text-lg font-semibold">{user.name}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-lg">{user.email}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Role</p>
                <p className="text-lg capitalize font-semibold text-blue-600">{user.role}</p>
              </div>

              {user.mobileNumber && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Mobile Number</p>
                  <p className="text-lg">{user.mobileNumber}</p>
                </div>
              )}

              {user.aadhaarNumber && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Aadhaar Number</p>
                  <p className="text-lg">{user.aadhaarNumber}</p>
                </div>
              )}

              {user.address && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Address</p>
                  <p className="text-lg">{user.address}</p>
                </div>
              )}

              {user.role === "driver" && (
                <>
                  {user.drivingLicenseNumber && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Driving License</p>
                      <p className="text-lg">{user.drivingLicenseNumber}</p>
                    </div>
                  )}

                  {user.vehicleName && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Vehicle Name</p>
                      <p className="text-lg">{user.vehicleName}</p>
                    </div>
                  )}

                  {user.vehicleNumber && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Vehicle Number</p>
                      <p className="text-lg">{user.vehicleNumber}</p>
                    </div>
                  )}

                  {user.rating && (
                    <div>
                      <p className="text-sm font-medium text-gray-500">Rating</p>
                      <p className="text-lg font-semibold text-yellow-500">⭐ {user.rating}</p>
                    </div>
                  )}
                </>
              )}
            </div>

            <button
              onClick={() => setShowProfileModal(false)}
              className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
