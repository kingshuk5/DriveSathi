"use client"

import { useEffect, useState, useCallback } from "react"
import { getNotificationService, type Notification } from "@/lib/notifications"
import { useAuth } from "@/lib/auth-context"

export function useNotifications() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!user?.id) return

    const notificationService = getNotificationService()

    // Get initial notifications
    const initial = notificationService.getNotifications(user.id)
    setNotifications(initial)
    updateUnreadCount(initial)

    // Subscribe to new notifications
    const unsubscribe = notificationService.subscribe(user.id, (notification) => {
      setNotifications((prev) => [notification, ...prev])
      setUnreadCount((prev) => prev + 1)
    })

    return unsubscribe
  }, [user?.id])

  const updateUnreadCount = useCallback((notifs: Notification[]) => {
    setUnreadCount(notifs.filter((n) => !n.read).length)
  }, [])

  const markAsRead = useCallback(
    (notificationId: string) => {
      if (!user?.id) return

      const notificationService = getNotificationService()
      notificationService.markAsRead(user.id, notificationId)

      setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)))
      setUnreadCount((prev) => Math.max(0, prev - 1))
    },
    [user?.id],
  )

  return {
    notifications,
    unreadCount,
    markAsRead,
  }
}
