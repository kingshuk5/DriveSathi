"use client"

import { useEffect, useState } from "react"
import { getNotificationService, type RideUpdate } from "@/lib/notifications"

export function useRideUpdates(rideId: string | null) {
  const [rideUpdate, setRideUpdate] = useState<RideUpdate | null>(null)

  useEffect(() => {
    if (!rideId) return

    const notificationService = getNotificationService()

    const unsubscribe = notificationService.subscribeToRideUpdates(rideId, (update) => {
      setRideUpdate(update)
    })

    return unsubscribe
  }, [rideId])

  return rideUpdate
}
