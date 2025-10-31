"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface PassengerHeaderProps {
  user: {
    id: string
    email: string
    name: string
    role: "admin" | "driver" | "passenger"
  }
}

export default function PassengerHeader({ user }: PassengerHeaderProps) {
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/passenger/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">DS</div>
          <span className="font-bold text-lg text-foreground">DriveSathi</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-medium text-foreground">{user.name}</p>
            <p className="text-sm text-text-secondary">Passenger</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-surface transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
