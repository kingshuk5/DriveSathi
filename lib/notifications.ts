export type NotificationType =
  | "ride_request"
  | "ride_accepted"
  | "driver_arrived"
  | "ride_started"
  | "ride_completed"
  | "payment_processed"
  | "ride_cancelled"
  | "rating_received"
  | "message"

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  data?: Record<string, any>
  read: boolean
  timestamp: string
  actionUrl?: string
}

export interface RideUpdate {
  rideId: string
  status: "pending" | "accepted" | "started" | "completed" | "cancelled" | "driver_arrived"
  driverId?: string
  passengerId?: string
  driverLocation?: { lat: number; lng: number }
  eta?: number // in minutes
  updatedAt: string
}

/**
 * Mock notification service
 * In production, this would use WebSockets or Firebase Realtime Database
 */
export class NotificationService {
  private notifications: Map<string, Notification[]> = new Map()
  private subscribers: Map<string, Set<(notification: Notification) => void>> = new Map()
  private updateSubscribers: Map<string, Set<(update: RideUpdate) => void>> = new Map()

  /**
   * Add notification to queue
   */
  addNotification(notification: Omit<Notification, "id" | "timestamp">): Notification {
    const fullNotification: Notification = {
      ...notification,
      id: `NOTIF-${Date.now()}`,
      timestamp: new Date().toISOString(),
    }

    if (!this.notifications.has(notification.userId)) {
      this.notifications.set(notification.userId, [])
    }

    this.notifications.get(notification.userId)!.push(fullNotification)

    // Notify subscribers
    this.notifySubscribers(notification.userId, fullNotification)

    return fullNotification
  }

  /**
   * Get notifications for a user
   */
  getNotifications(userId: string, limit = 50): Notification[] {
    return (this.notifications.get(userId) || [])
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit)
  }

  /**
   * Mark notification as read
   */
  markAsRead(userId: string, notificationId: string): void {
    const userNotifications = this.notifications.get(userId)
    if (userNotifications) {
      const notification = userNotifications.find((n) => n.id === notificationId)
      if (notification) {
        notification.read = true
      }
    }
  }

  /**
   * Subscribe to notifications
   */
  subscribe(userId: string, callback: (notification: Notification) => void): () => void {
    if (!this.subscribers.has(userId)) {
      this.subscribers.set(userId, new Set())
    }

    this.subscribers.get(userId)!.add(callback)

    // Return unsubscribe function
    return () => {
      this.subscribers.get(userId)?.delete(callback)
    }
  }

  /**
   * Notify all subscribers
   */
  private notifySubscribers(userId: string, notification: Notification): void {
    const callbacks = this.subscribers.get(userId)
    if (callbacks) {
      callbacks.forEach((callback) => callback(notification))
    }
  }

  /**
   * Subscribe to ride updates
   */
  subscribeToRideUpdates(rideId: string, callback: (update: RideUpdate) => void): () => void {
    if (!this.updateSubscribers.has(rideId)) {
      this.updateSubscribers.set(rideId, new Set())
    }

    this.updateSubscribers.get(rideId)!.add(callback)

    // Return unsubscribe function
    return () => {
      this.updateSubscribers.get(rideId)?.delete(callback)
    }
  }

  /**
   * Update ride status
   */
  updateRideStatus(update: RideUpdate): void {
    const callbacks = this.updateSubscribers.get(update.rideId)
    if (callbacks) {
      callbacks.forEach((callback) => callback(update))
    }

    // Send notifications to both driver and passenger
    if (update.status === "accepted" && update.passengerId) {
      this.addNotification({
        userId: update.passengerId,
        type: "ride_accepted",
        title: "Ride Accepted",
        message: "Your ride request has been accepted by the driver",
        data: { rideId: update.rideId, driverId: update.driverId },
        read: false,
        actionUrl: `/passenger/rides/${update.rideId}`,
      })
    }

    if (update.status === "driver_arrived" && update.passengerId) {
      this.addNotification({
        userId: update.passengerId,
        type: "driver_arrived",
        title: "Driver Arrived",
        message: "Your driver has arrived at the pickup location",
        data: { rideId: update.rideId },
        read: false,
        actionUrl: `/passenger/rides/${update.rideId}`,
      })
    }

    if (update.status === "completed" && update.passengerId) {
      this.addNotification({
        userId: update.passengerId,
        type: "ride_completed",
        title: "Ride Completed",
        message: "Your ride has been completed successfully",
        data: { rideId: update.rideId },
        read: false,
        actionUrl: `/passenger/rides/${update.rideId}`,
      })
    }
  }
}

// Singleton instance
let notificationServiceInstance: NotificationService | null = null

export function getNotificationService(): NotificationService {
  if (!notificationServiceInstance) {
    notificationServiceInstance = new NotificationService()
  }
  return notificationServiceInstance
}
