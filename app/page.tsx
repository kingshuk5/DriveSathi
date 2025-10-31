"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      // Redirect based on role
      if (user.role === "admin") router.push("/admin/dashboard")
      else if (user.role === "driver") router.push("/driver/dashboard")
      else if (user.role === "passenger") router.push("/passenger/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome to DriveSathi</h1>
          <p className="text-xl text-gray-600 mb-8">Share rides, save money, connect with drivers and passengers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🚗</div>
            <h3 className="text-xl font-bold mb-2">For Drivers</h3>
            <p className="text-gray-600 mb-6">Post your rides and earn money by sharing your journey</p>
            
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">For Passengers</h3>
            <p className="text-gray-600 mb-6">Find affordable rides and connect with verified drivers</p>
            
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-2">For Admins</h3>
            <p className="text-gray-600 mb-6">Monitor platform activities and manage users</p>
            
          </div>
        </div>

        <div className="text-center">
          <Link
              href="/login"
              className="inline-block px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
          <p className="text-gray-600 mt-5 mb-4">Don't have an account?</p>
          <Link
            href="/register"
            className="inline-block px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  )
}
