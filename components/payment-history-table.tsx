"use client"

import { DownloadCloud } from "lucide-react"
// import { Button } from "@/components/ui/button"
import type { Transaction } from "@/lib/api"

export interface PaymentHistoryTableProps {
  transactions: Transaction[]
  isLoading?: boolean
}

export function PaymentHistoryTable({ transactions, isLoading = false }: PaymentHistoryTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No transactions found</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Transaction ID</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Route</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
            <th className="text-right py-3 px-4 font-medium text-gray-700">Amount</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
            <th className="text-center py-3 px-4 font-medium text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 text-sm">
                {new Date(transaction.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="py-3 px-4 text-sm font-medium text-gray-900">{transaction.id}</td>
              <td className="py-3 px-4 text-sm">
                <div className="text-gray-900 font-medium text-sm">
                  {transaction.rideDetails?.from?.substring(0, 20)}...
                </div>
                <div className="text-gray-500 text-xs">to {transaction.rideDetails?.to?.substring(0, 15)}...</div>
              </td>
              <td className="py-3 px-4 text-sm">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    transaction.type === "payment" ? "bg-blue-100 text-blue-800" : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {transaction.type === "payment" ? "Payment" : "Refund"}
                </span>
              </td>
              <td
                className={`py-3 px-4 text-sm font-bold text-right ${
                  transaction.amount > 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                {transaction.amount > 0 ? "-" : "+"}₹{Math.abs(transaction.amount)}
              </td>
              <td className="py-3 px-4 text-sm">
                <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                  {transaction.status}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                <button  className="text-blue-600 size-sm hover:text-blue-800 hover:bg-blue-50">
                  <DownloadCloud className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
