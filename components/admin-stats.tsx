"use client"

import { useState } from "react"

interface StatCard {
  label: string
  value: number
  change: number
  icon: string
}

export default function AdminStats() {
  const [stats] = useState<StatCard[]>([
    { label: "Total Users", value: 1234, change: 12, icon: "👥" },
    { label: "Active Drivers", value: 456, change: 8, icon: "🚗" },
    { label: "Total Rides", value: 3890, change: 25, icon: "🛣️" },
    { label: "Revenue", value: 45230, change: 18, icon: "💰" },
  ])

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
          <p className="text-sm text-green-600 mt-4">
            <span className="font-medium">+{stat.change}%</span> from last month
          </p>
        </div>
      ))}
    </div>
  )
}
