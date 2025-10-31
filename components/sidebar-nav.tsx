"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

interface NavItem {
  label: string
  href: string
  icon: string
}

export default function SidebarNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const navItems: NavItem[] = []

  if (user?.role === "admin") {
    navItems.push(
      { label: "Dashboard", href: "/admin/dashboard", icon: "📊" },
      { label: "Users", href: "/admin/dashboard?tab=users", icon: "👥" },
      { label: "Drivers", href: "/admin/dashboard?tab=drivers", icon: "🚗" },
      { label: "Reports", href: "/admin/dashboard?tab=reports", icon: "📈" },
    )
  } else if (user?.role === "driver") {
    navItems.push(
      { label: "Dashboard", href: "/driver/dashboard", icon: "🏠" },
      { label: "My Rides", href: "/driver/dashboard?tab=active", icon: "🚗" },
      { label: "Earnings", href: "/driver/dashboard?tab=earnings", icon: "💰" },
    )
  } else if (user?.role === "passenger") {
    navItems.push(
      { label: "Find Rides", href: "/passenger/dashboard", icon: "🔍" },
      { label: "My Bookings", href: "/passenger/dashboard?tab=booked", icon: "📋" },
    )
  }

  return (
    <nav className="space-y-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href.split("?")[0])
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              isActive ? "bg-primary text-white" : "text-text-secondary hover:bg-surface hover:text-foreground"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
