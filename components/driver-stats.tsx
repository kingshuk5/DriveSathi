"use client"

import { useState } from "react"

interface StatCard {
  label: string
  value: string | number
  icon: string
}

export default function DriverStats() {
  const [stats] = useState<StatCard[]>([
    { label: "Active Rides", value: 3, icon: "🚗" },
    { label: "Completed Rides", value: 127, icon: "✓" },
    { label: "Rating", value: "4.8", icon: "⭐" },
    { label: "This Month Earnings", value: "₹2,450", icon: "💰" },
  ])

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
