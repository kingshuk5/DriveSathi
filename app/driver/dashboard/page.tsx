"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DriverHeader from "@/components/driver-header"
import DriverStats from "@/components/driver-stats"
import RidesList from "@/components/rides-list"
import PostRideModal from "@/components/post-ride-modal"

export default function DriverDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [showPostRideModal, setShowPostRideModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"active" | "completed" | "earnings">("active")

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "driver")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== "driver") {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DriverHeader user={user} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => window.history.back()}
          className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back
        </button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Driver Dashboard</h1>
            <p className="text-gray-600">Manage your rides and earnings</p>
          </div>
          <button
            onClick={() => setShowPostRideModal(true)}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Post New Ride
          </button>
        </div>

        {/* Stats */}
        <DriverStats />

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {(["active", "completed", "earnings"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab === "active" && "Active Rides"}
              {tab === "completed" && "Completed Rides"}
              {tab === "earnings" && "Earnings"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "active" && <RidesList status="active" />}
        {activeTab === "completed" && <RidesList status="completed" />}
        {activeTab === "earnings" && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Earnings Summary</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <p className="text-gray-600 text-sm mb-1">This Month</p>
                <p className="text-3xl font-bold text-gray-900">₹2,450</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-gray-600 text-sm mb-1">This Year</p>
                <p className="text-3xl font-bold text-gray-900">₹18,920</p>
              </div>
              <div className="border-l-4 border-gray-400 pl-4">
                <p className="text-gray-600 text-sm mb-1">Total Earnings</p>
                <p className="text-3xl font-bold text-gray-900">₹28,450</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Post Ride Modal */}
      {showPostRideModal && <PostRideModal onClose={() => setShowPostRideModal(false)} />}
    </div>
  )
}
