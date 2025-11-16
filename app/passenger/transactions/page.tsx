"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { getTransactionHistory, Transaction } from "@/lib/api"
import { PaymentHistoryTable } from "@/components/payment-history-table"
import { ArrowLeft, Filter } from "lucide-react"
// import { Button } from "@/components/ui/button"

export default function PassengerTransactionsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  // Define the Transaction type if not already imported
  // type Transaction = { id: string; type: string; amount: number; ... };

  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([])
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [filterType, setFilterType] = useState<"all" | "payment" | "refund">("all")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
      return
    }

    if (user?.id) {
      loadTransactions()
    }
  }, [user, isLoading])

  const loadTransactions = async () => {
    setIsLoadingData(true)
    try {
      const data = await getTransactionHistory(user?.id || "", 50)
      setTransactions(data)
      filterTransactions(data, "all")
    } catch (error) {
      console.error("Error loading transactions:", error)
    } finally {
      setIsLoadingData(false)
    }
  }

  const filterTransactions = (data: any[], type: string) => {
    if (type === "all") {
      setFilteredTransactions(data)
    } else {
      setFilteredTransactions(data.filter((t) => t.type === type))
    }
    setFilterType(type as any)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user || user.role !== "passenger") {
    return null
  }

  const totalPayments = transactions.filter((t) => t.type === "payment").reduce((sum, t) => sum + t.amount, 0)
  const totalRefunds = transactions.filter((t) => t.type === "refund").reduce((sum, t) => sum + Math.abs(t.amount), 0)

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
          <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Spent</p>
            <p className="text-3xl font-bold text-gray-900">₹{totalPayments.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-500 mt-2">
              {transactions.filter((t) => t.type === "payment").length} rides
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Refunds</p>
            <p className="text-3xl font-bold text-green-600">₹{totalRefunds.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-500 mt-2">
              {transactions.filter((t) => t.type === "refund").length} refunds
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium mb-2">Net Spent</p>
            <p className="text-3xl font-bold text-blue-600">
              ₹{(totalPayments - totalRefunds).toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-gray-500 mt-2">Overall balance</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="font-medium text-gray-900">Filter Transactions</h2>
          </div>
          <div className="flex gap-4">
            {(["all", "payment", "refund"] as const).map((type) => (
              <button
                key={type}
                onClick={() => filterTransactions(transactions, type)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  filterType === type ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type === "all" ? "All" : type === "payment" ? "Payments" : "Refunds"}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <PaymentHistoryTable transactions={filteredTransactions} isLoading={isLoadingData} />
        </div>
      </div>
    </div>
  )
}
