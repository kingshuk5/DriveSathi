"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { getTransactionHistory, Transaction } from "@/lib/api"
import { PaymentHistoryTable } from "@/components/payment-history-table"
import { ArrowLeft, TrendingUp } from "lucide-react"
// import { Button } from "@/components/button"

export default function DriverEarningsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoadingData, setIsLoadingData] = useState(true)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
      return
    }

    if (user?.id) {
      loadEarnings()
    }
  }, [user, isLoading])

  const loadEarnings = async () => {
    setIsLoadingData(true)
    try {
      const data = await getTransactionHistory(user?.id || "", 50)
      // Filter only payments (earnings)
      const earnings = data.filter((t) => t.type === "payment")
      setTransactions(earnings)
    } catch (error) {
      console.error("Error loading earnings:", error)
    } finally {
      setIsLoadingData(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user || user.role !== "driver") {
    return null
  }

  const totalEarnings = transactions.reduce((sum, t) => sum + t.amount, 0)
  const averagePerRide = transactions.length > 0 ? Math.round(totalEarnings / transactions.length) : 0
  const thisMonthEarnings = transactions
    .filter((t) => {
      const rideDate = new Date(t.date)
      const now = new Date()
      return rideDate.getMonth() === now.getMonth() && rideDate.getFullYear() === now.getFullYear()
    })
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            // variant="ghost"
            onClick={() => router.back()}
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Your Earnings</h1>
        </div>

        {/* Earnings Summary */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Earnings</p>
            <p className="text-3xl font-bold text-gray-900">₹{totalEarnings.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-500 mt-2">{transactions.length} completed rides</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">This Month</p>
            <p className="text-3xl font-bold text-green-600">₹{thisMonthEarnings.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-500 mt-2">Current month earnings</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">Average per Ride</p>
            <p className="text-3xl font-bold text-blue-600">₹{averagePerRide.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-500 mt-2">Average earnings</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-gray-600 text-sm font-medium">Rides Completed</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{transactions.length}</p>
            <p className="text-xs text-gray-500 mt-2">Total rides</p>
          </div>
        </div>

        {/* Earnings History Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Earnings History</h2>
          </div>
          <PaymentHistoryTable transactions={transactions} isLoading={isLoadingData} />
        </div>
      </div>
    </div>
  )
}
