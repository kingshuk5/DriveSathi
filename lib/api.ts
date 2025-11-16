// API fetching functions for DriveSathi
// Currently using dummy/mock data - will be replaced with real backend calls later

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

// Dummy data generators
const generateDummyUser = (id: string, role: "admin" | "driver" | "passenger", userData?: any) => {
  const indianNames = {
    driver: ["Rajesh Kumar", "Amit Patel", "Vikram Singh", "Arjun Sharma", "Nikhil Gupta"],
    passenger: ["Priya Sharma", "Anjali Verma", "Neha Singh", "Divya Patel", "Shreya Gupta"],
    admin: ["Admin User"],
  }

  const randomName = indianNames[role][Math.floor(Math.random() * indianNames[role].length)]

  const baseUser = {
    id,
    email: `${role}${Math.floor(Math.random() * 1000)}@drivesathi.com`,
    name: randomName,
    phone: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
    role,
    profileImage: "/user-profile.jpg",
    createdAt: new Date().toISOString(),
  }

  if (role === "passenger") {
    return {
      ...baseUser,
      mobileNumber: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
      aadhaarNumber: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
      address: [
        "123 MG Road, Bangalore",
        "456 Marine Drive, Mumbai",
        "789 Connaught Place, Delhi",
        "321 Banjara Hills, Hyderabad",
      ][Math.floor(Math.random() * 4)],
      ...userData,
    }
  }

  if (role === "driver") {
    return {
      ...baseUser,
      mobileNumber: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
      aadhaarNumber: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
      address: [
        "123 MG Road, Bangalore",
        "456 Marine Drive, Mumbai",
        "789 Connaught Place, Delhi",
        "321 Banjara Hills, Hyderabad",
      ][Math.floor(Math.random() * 4)],
      drivingLicenseNumber: "DL-" + Math.floor(Math.random() * 9000000 + 1000000),
      vehicleName: ["Honda City", "Maruti Swift", "Hyundai i20", "Tata Nexon"][Math.floor(Math.random() * 4)],
      vehicleNumber:
        "MH-" +
        Math.floor(Math.random() * 99 + 1) +
        "-" +
        String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
        String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
        "-" +
        Math.floor(Math.random() * 9000 + 1000),
      rating: (Math.random() * 2 + 3).toFixed(1),
      totalRides: Math.floor(Math.random() * 500 + 50),
      ...userData,
    }
  }

  return baseUser
}

const generateDummyRide = (id: string, driverId: string) => ({
  id,
  driverId,
  driverName: "Nabarun Dutta",
  driverRating: 4.8,
  source: "Mumbai Central",
  destination: "Bandra",
  departureTime: "10:30 AM",
  departureDate: new Date().toISOString().split("T")[0],
  availableSeats: 3,
  pricePerSeat: 250,
  vehicleType: "Sedan",
  vehicleNumber: "MH-01-AB-1234",
  totalSeats: 4,
  bookedSeats: 1,
  description: "Comfortable ride with AC and music system",
  createdAt: new Date().toISOString(),
})

const generateDummyBooking = (id: string, rideId: string, passengerId: string) => ({
  id,
  rideId,
  passengerId,
  passengerName: "Sunanda Das",
  source: "Mumbai Central",
  destination: "Bandra",
  departureDate: new Date().toISOString().split("T")[0],
  departureTime: "10:30 AM",
  seatsBooked: 2,
  totalPrice: 500,
  status: "confirmed",
  driverName: "Rocky Gupta",
  driverPhone: "+91-9876543210",
  vehicleNumber: "MH-01-AB-1234",
  createdAt: new Date().toISOString(),
})

// Auth API calls
export const authAPI = {
  login: async (email: string, password: string, role: "admin" | "driver" | "passenger") => {
    // const response = await fetch(`${API_BASE_URL}/auth/login`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email, password, role }),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Login successful",
      data: {
        user: generateDummyUser("user-123", role),
        token: "dummy-jwt-token-" + Date.now(),
      },
    }
  },

  register: async (userData: any) => {
    // const response = await fetch(`${API_BASE_URL}/auth/register`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(userData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Registration successful",
      data: {
        user: generateDummyUser("user-" + Date.now(), userData.role),
        token: "dummy-jwt-token-" + Date.now(),
      },
    }
  },

  forgotPassword: async (email: string) => {
    // const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email }),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Password reset link sent to your email",
      data: { resetToken: "dummy-reset-token-" + Date.now() },
    }
  },

  changePassword: async (token: string, newPassword: string) => {
    // const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ token, newPassword }),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Password changed successfully",
    }
  },

  logout: async () => {
    // const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      success: true,
      message: "Logged out successfully",
    }
  },
}

// User API calls
export const userAPI = {
  getProfile: async (userId: string) => {
    // const response = await fetch(`${API_BASE_URL}/users/${userId}`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      success: true,
      data: generateDummyUser(userId, "driver"),
    }
  },

  updateProfile: async (userId: string, userData: any) => {
    // const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(userData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Profile updated successfully",
      data: { ...generateDummyUser(userId, userData.role || "driver"), ...userData },
    }
  },

  getAllUsers: async () => {
    // const response = await fetch(`${API_BASE_URL}/users`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: [
        generateDummyUser("user-1", "driver"),
        generateDummyUser("user-2", "passenger"),
        generateDummyUser("user-3", "driver"),
        generateDummyUser("user-4", "passenger"),
        generateDummyUser("user-5", "driver"),
      ],
    }
  },

  createUser: async (userData: any) => {
    // const response = await fetch(`${API_BASE_URL}/users`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(userData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "User created successfully",
      data: generateDummyUser("user-" + Date.now(), userData.role),
    }
  },
}

// Ride API calls
export const rideAPI = {
  postRide: async (rideData: any) => {
    // const response = await fetch(`${API_BASE_URL}/rides`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(rideData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Ride posted successfully",
      data: generateDummyRide("ride-" + Date.now(), "driver-123"),
    }
  },

  searchRides: async (source: string, destination: string, date: string) => {
    // const response = await fetch(`${API_BASE_URL}/rides/search?source=${source}&destination=${destination}&date=${date}`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 800))
    return {
      success: true,
      data: [
        generateDummyRide("ride-1", "driver-1"),
        generateDummyRide("ride-2", "driver-2"),
        generateDummyRide("ride-3", "driver-3"),
        generateDummyRide("ride-4", "driver-4"),
      ],
    }
  },

  getRideById: async (rideId: string) => {
    // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      success: true,
      data: generateDummyRide(rideId, "driver-123"),
    }
  },

  getDriverRides: async (driverId: string) => {
    // const response = await fetch(`${API_BASE_URL}/drivers/${driverId}/rides`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: [
        generateDummyRide("ride-1", driverId),
        generateDummyRide("ride-2", driverId),
        generateDummyRide("ride-3", driverId),
      ],
    }
  },

  getPassengerBookings: async (passengerId: string) => {
    // const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}/bookings`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: [
        generateDummyBooking("booking-1", "ride-1", passengerId),
        generateDummyBooking("booking-2", "ride-2", passengerId),
      ],
    }
  },

  bookRide: async (rideId: string, bookingData: any) => {
    // const response = await fetch(`${API_BASE_URL}/rides/${rideId}/book`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(bookingData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Ride booked successfully",
      data: generateDummyBooking("booking-" + Date.now(), rideId, "passenger-123"),
    }
  },

  getAllRides: async () => {
    // const response = await fetch(`${API_BASE_URL}/rides`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: [
        generateDummyRide("ride-1", "driver-1"),
        generateDummyRide("ride-2", "driver-2"),
        generateDummyRide("ride-3", "driver-3"),
        generateDummyRide("ride-4", "driver-4"),
        generateDummyRide("ride-5", "driver-5"),
      ],
    }
  },

  updateRide: async (rideId: string, rideData: any) => {
    // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(rideData),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Ride updated successfully",
      data: { ...generateDummyRide(rideId, "driver-123"), ...rideData },
    }
  },

  deleteRide: async (rideId: string) => {
    // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`, {
    //   method: "DELETE",
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Ride deleted successfully",
    }
  },

  cancelBooking: async (bookingId: string) => {
    // const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/cancel`, {
    //   method: "POST",
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "Booking cancelled successfully",
    }
  },
}

// Admin API calls
export const adminAPI = {
  getDashboardStats: async () => {
    // const response = await fetch(`${API_BASE_URL}/admin/stats`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: {
        totalRides: 1250,
        totalUsers: 3450,
        totalDrivers: 890,
        totalPassengers: 2560,
        totalBookings: 5680,
        totalRevenue: 1425000,
        activeRides: 45,
        completedRides: 1205,
      },
    }
  },

  getAllBookings: async () => {
    // const response = await fetch(`${API_BASE_URL}/admin/bookings`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: [
        generateDummyBooking("booking-1", "ride-1", "passenger-1"),
        generateDummyBooking("booking-2", "ride-2", "passenger-2"),
        generateDummyBooking("booking-3", "ride-3", "passenger-3"),
        generateDummyBooking("booking-4", "ride-4", "passenger-4"),
      ],
    }
  },

  getDriverStats: async () => {
    // const response = await fetch(`${API_BASE_URL}/admin/driver-stats`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: {
        totalDrivers: 890,
        activeDrivers: 234,
        totalEarnings: 1200000,
        averageRating: 4.6,
        topDriver: {
          name: "John Driver",
          earnings: 45000,
          rating: 4.9,
          ridesCompleted: 156,
        },
      },
    }
  },

  getPassengerStats: async () => {
    // const response = await fetch(`${API_BASE_URL}/admin/passenger-stats`)
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      data: {
        totalPassengers: 2560,
        activePassengers: 678,
        totalBookings: 5680,
        averageRating: 4.5,
        topPassenger: {
          name: "Jane Passenger",
          bookings: 89,
          rating: 4.8,
          totalSpent: 22500,
        },
      },
    }
  },

  updateUserStatus: async (userId: string, status: string) => {
    // const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ status }),
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "User status updated successfully",
      data: { userId, status },
    }
  },

  deleteUser: async (userId: string) => {
    // const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
    //   method: "DELETE",
    // })
    // const data = await response.json()
    // return data

    // Dummy data for now
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      success: true,
      message: "User deleted successfully",
    }
  },
}

// Payment-related types and functions
export interface Transaction {
  id: string
  rideId: string
  type: "payment" | "refund"
  amount: number
  currency: string
  status: "completed" | "pending" | "failed"
  date: string
  paymentMethod: string
  rideDetails?: {
    from: string
    to: string
    distance: number
    passengers?: number
  }
  reason?: string
}

// Payment related functions
export const paymentAPI = {
  initializePayment: async (amount: number, rideId: string, passengerId: string) => {
    // Mock response
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      orderId: `ORD-${Date.now()}`,
      amount,
      currency: "INR",
      rideId,
      passengerId,
      status: "initiated",
    }

    /*
    // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/initialize`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     amount,
    //     rideId,
    //     passengerId,
    //     currency: 'INR',
    //   }),
    // });
    // const data = await response.json();
    // return data;
    */
  },

  processPayment: async (orderId: string, paymentId: string, signature: string) => {
    // Mock response
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      orderId,
      paymentId,
      signature,
      status: "completed",
      timestamp: new Date().toISOString(),
    }

    /*
    // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/verify`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     orderId,
    //     paymentId,
    //     signature,
    //   }),
    // });
    // const data = await response.json();
    // return data;
    */
  },
}

export const getTransactionHistory = async (userId: string, limit = 10): Promise<Transaction[]> => {
  // Mock transaction history
  await new Promise((resolve) => setTimeout(resolve, 600))
  const transactions: Transaction[] = [
    {
      id: "TXN-001",
      rideId: "RIDE-001",
      type: "payment",
      amount: 385,
      currency: "INR",
      status: "completed",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      paymentMethod: "Razorpay",
      rideDetails: {
        from: "Connaught Place, Delhi",
        to: "Sector 1, Noida",
        distance: 25.5,
        passengers: 1,
      },
    },
    {
      id: "TXN-002",
      rideId: "RIDE-002",
      type: "payment",
      amount: 210,
      currency: "INR",
      status: "completed",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      paymentMethod: "Razorpay",
      rideDetails: {
        from: "Delhi Airport",
        to: "Dwarka, Delhi",
        distance: 14,
        passengers: 1,
      },
    },
    {
      id: "TXN-003",
      rideId: "RIDE-003",
      type: "refund",
      amount: -150,
      currency: "INR",
      status: "completed",
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      paymentMethod: "Razorpay",
      reason: "Ride cancelled",
      rideDetails: {
        from: "Hauz Khas, Delhi",
        to: "Gurgaon",
        distance: 18,
        passengers: 1,
      },
    },
  ]

  return transactions.slice(0, limit)

  /*
  // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/transactions?userId=${userId}&limit=${limit}`);
  // const data = await response.json();
  // return data;
  */
}

export const getPaymentReceipt = async (transactionId: string) => {
  // Mock receipt
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    transactionId,
    receiptNumber: `RCP-${Date.now()}`,
    date: new Date().toISOString(),
    amount: 385,
    currency: "INR",
    status: "completed",
    paymentMethod: "Razorpay",
    rideDetails: {
      rideId: "RIDE-001",
      from: "Connaught Place, Delhi",
      to: "Sector 1, Noida",
      distance: 25.5,
      duration: "45 minutes",
      baseFare: 50,
      distanceFare: 335,
      totalFare: 385,
    },
  }

  /*
  // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/receipts/${transactionId}`);
  // const data = await response.json();
  // return data;
  */
}







// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

// // Dummy data generators
// const generateDummyUser = (id: string, role: "admin" | "driver" | "passenger", userData?: any) => {
//   const indianNames = {
//     driver: ["Rajesh Kumar", "Amit Patel", "Vikram Singh", "Arjun Sharma", "Nikhil Gupta"],
//     passenger: ["Priya Sharma", "Anjali Verma", "Neha Singh", "Divya Patel", "Shreya Gupta"],
//     admin: ["Admin User"],
//   }

//   const randomName = indianNames[role][Math.floor(Math.random() * indianNames[role].length)]

//   const baseUser = {
//     id,
//     email: `${role}${Math.floor(Math.random() * 1000)}@drivesathi.com`,
//     name: randomName,
//     phone: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
//     role,
//     profileImage: "/user-profile.jpg",
//     createdAt: new Date().toISOString(),
//   }

//   if (role === "passenger") {
//     return {
//       ...baseUser,
//       mobileNumber: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
//       aadhaarNumber: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
//       address: [
//         "123 MG Road, Bangalore",
//         "456 Marine Drive, Mumbai",
//         "789 Connaught Place, Delhi",
//         "321 Banjara Hills, Hyderabad",
//       ][Math.floor(Math.random() * 4)],
//       ...userData,
//     }
//   }

//   if (role === "driver") {
//     return {
//       ...baseUser,
//       mobileNumber: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
//       aadhaarNumber: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
//       address: [
//         "123 MG Road, Bangalore",
//         "456 Marine Drive, Mumbai",
//         "789 Connaught Place, Delhi",
//         "321 Banjara Hills, Hyderabad",
//       ][Math.floor(Math.random() * 4)],
//       drivingLicenseNumber: "DL-" + Math.floor(Math.random() * 9000000 + 1000000),
//       vehicleName: ["Honda City", "Maruti Swift", "Hyundai i20", "Tata Nexon"][Math.floor(Math.random() * 4)],
//       vehicleNumber:
//         "MH-" +
//         Math.floor(Math.random() * 99 + 1) +
//         "-" +
//         String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
//         String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
//         "-" +
//         Math.floor(Math.random() * 9000 + 1000),
//       rating: (Math.random() * 2 + 3).toFixed(1),
//       totalRides: Math.floor(Math.random() * 500 + 50),
//       ...userData,
//     }
//   }

//   return baseUser
// }

// const generateDummyRide = (id: string, driverId: string) => ({
//   id,
//   driverId,
//   driverName: "Nabarun Dutta",
//   driverRating: 4.8,
//   source: "Mumbai Central",
//   destination: "Bandra",
//   departureTime: "10:30 AM",
//   departureDate: new Date().toISOString().split("T")[0],
//   availableSeats: 3,
//   pricePerSeat: 250,
//   vehicleType: "Sedan",
//   vehicleNumber: "MH-01-AB-1234",
//   totalSeats: 4,
//   bookedSeats: 1,
//   description: "Comfortable ride with AC and music system",
//   createdAt: new Date().toISOString(),
// })

// const generateDummyBooking = (id: string, rideId: string, passengerId: string) => ({
//   id,
//   rideId,
//   passengerId,
//   passengerName: "Sunanda Das",
//   source: "Mumbai Central",
//   destination: "Bandra",
//   departureDate: new Date().toISOString().split("T")[0],
//   departureTime: "10:30 AM",
//   seatsBooked: 2,
//   totalPrice: 500,
//   status: "confirmed",
//   driverName: "Rocky Gupta",
//   driverPhone: "+91-9876543210",
//   vehicleNumber: "MH-01-AB-1234",
//   createdAt: new Date().toISOString(),
// })

// // Auth API calls
// export const authAPI = {
//   login: async (email: string, password: string, role: "admin" | "driver" | "passenger") => {
//     // const response = await fetch(`${API_BASE_URL}/auth/login`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify({ email, password, role }),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Login successful",
//       data: {
//         user: generateDummyUser("user-123", role),
//         token: "dummy-jwt-token-" + Date.now(),
//       },
//     }
//   },

//   register: async (userData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/auth/register`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(userData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Registration successful",
//       data: {
//         user: generateDummyUser("user-" + Date.now(), userData.role),
//         token: "dummy-jwt-token-" + Date.now(),
//       },
//     }
//   },

//   forgotPassword: async (email: string) => {
//     // const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify({ email }),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Password reset link sent to your email",
//       data: { resetToken: "dummy-reset-token-" + Date.now() },
//     }
//   },

//   changePassword: async (token: string, newPassword: string) => {
//     // const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify({ token, newPassword }),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Password changed successfully",
//     }
//   },

//   logout: async () => {
//     // const response = await fetch(`${API_BASE_URL}/auth/logout`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 300))
//     return {
//       success: true,
//       message: "Logged out successfully",
//     }
//   },
// }

// // User API calls
// export const userAPI = {
//   getProfile: async (userId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/users/${userId}`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 300))
//     return {
//       success: true,
//       data: generateDummyUser(userId, "driver"),
//     }
//   },

//   updateProfile: async (userId: string, userData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
//     //   method: "PUT",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(userData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Profile updated successfully",
//       data: { ...generateDummyUser(userId, userData.role || "driver"), ...userData },
//     }
//   },

//   getAllUsers: async () => {
//     // const response = await fetch(`${API_BASE_URL}/users`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: [
//         generateDummyUser("user-1", "driver"),
//         generateDummyUser("user-2", "passenger"),
//         generateDummyUser("user-3", "driver"),
//         generateDummyUser("user-4", "passenger"),
//         generateDummyUser("user-5", "driver"),
//       ],
//     }
//   },

//   createUser: async (userData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/users`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(userData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "User created successfully",
//       data: generateDummyUser("user-" + Date.now(), userData.role),
//     }
//   },
// }

// // Ride API calls
// export const rideAPI = {
//   postRide: async (rideData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/rides`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(rideData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Ride posted successfully",
//       data: generateDummyRide("ride-" + Date.now(), "driver-123"),
//     }
//   },

//   searchRides: async (source: string, destination: string, date: string) => {
//     // const response = await fetch(`${API_BASE_URL}/rides/search?source=${source}&destination=${destination}&date=${date}`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 800))
//     return {
//       success: true,
//       data: [
//         generateDummyRide("ride-1", "driver-1"),
//         generateDummyRide("ride-2", "driver-2"),
//         generateDummyRide("ride-3", "driver-3"),
//         generateDummyRide("ride-4", "driver-4"),
//       ],
//     }
//   },

//   getRideById: async (rideId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 300))
//     return {
//       success: true,
//       data: generateDummyRide(rideId, "driver-123"),
//     }
//   },

//   getDriverRides: async (driverId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/drivers/${driverId}/rides`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: [
//         generateDummyRide("ride-1", driverId),
//         generateDummyRide("ride-2", driverId),
//         generateDummyRide("ride-3", driverId),
//       ],
//     }
//   },

//   getPassengerBookings: async (passengerId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/passengers/${passengerId}/bookings`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: [
//         generateDummyBooking("booking-1", "ride-1", passengerId),
//         generateDummyBooking("booking-2", "ride-2", passengerId),
//       ],
//     }
//   },

//   bookRide: async (rideId: string, bookingData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/rides/${rideId}/book`, {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(bookingData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Ride booked successfully",
//       data: generateDummyBooking("booking-" + Date.now(), rideId, "passenger-123"),
//     }
//   },

//   getAllRides: async () => {
//     // const response = await fetch(`${API_BASE_URL}/rides`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: [
//         generateDummyRide("ride-1", "driver-1"),
//         generateDummyRide("ride-2", "driver-2"),
//         generateDummyRide("ride-3", "driver-3"),
//         generateDummyRide("ride-4", "driver-4"),
//         generateDummyRide("ride-5", "driver-5"),
//       ],
//     }
//   },

//   updateRide: async (rideId: string, rideData: any) => {
//     // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`, {
//     //   method: "PUT",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(rideData),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Ride updated successfully",
//       data: { ...generateDummyRide(rideId, "driver-123"), ...rideData },
//     }
//   },

//   deleteRide: async (rideId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/rides/${rideId}`, {
//     //   method: "DELETE",
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Ride deleted successfully",
//     }
//   },

//   cancelBooking: async (bookingId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/cancel`, {
//     //   method: "POST",
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "Booking cancelled successfully",
//     }
//   },
// }

// // Admin API calls
// export const adminAPI = {
//   getDashboardStats: async () => {
//     // const response = await fetch(`${API_BASE_URL}/admin/stats`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: {
//         totalRides: 1250,
//         totalUsers: 3450,
//         totalDrivers: 890,
//         totalPassengers: 2560,
//         totalBookings: 5680,
//         totalRevenue: 1425000,
//         activeRides: 45,
//         completedRides: 1205,
//       },
//     }
//   },

//   getAllBookings: async () => {
//     // const response = await fetch(`${API_BASE_URL}/admin/bookings`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: [
//         generateDummyBooking("booking-1", "ride-1", "passenger-1"),
//         generateDummyBooking("booking-2", "ride-2", "passenger-2"),
//         generateDummyBooking("booking-3", "ride-3", "passenger-3"),
//         generateDummyBooking("booking-4", "ride-4", "passenger-4"),
//       ],
//     }
//   },

//   getDriverStats: async () => {
//     // const response = await fetch(`${API_BASE_URL}/admin/driver-stats`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: {
//         totalDrivers: 890,
//         activeDrivers: 234,
//         totalEarnings: 1200000,
//         averageRating: 4.6,
//         topDriver: {
//           name: "John Driver",
//           earnings: 45000,
//           rating: 4.9,
//           ridesCompleted: 156,
//         },
//       },
//     }
//   },

//   getPassengerStats: async () => {
//     // const response = await fetch(`${API_BASE_URL}/admin/passenger-stats`)
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       data: {
//         totalPassengers: 2560,
//         activePassengers: 678,
//         totalBookings: 5680,
//         averageRating: 4.5,
//         topPassenger: {
//           name: "Jane Passenger",
//           bookings: 89,
//           rating: 4.8,
//           totalSpent: 22500,
//         },
//       },
//     }
//   },

//   updateUserStatus: async (userId: string, status: string) => {
//     // const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
//     //   method: "PUT",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify({ status }),
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "User status updated successfully",
//       data: { userId, status },
//     }
//   },

//   deleteUser: async (userId: string) => {
//     // const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
//     //   method: "DELETE",
//     // })
//     // const data = await response.json()
//     // return data

//     // Dummy data for now
//     await new Promise((resolve) => setTimeout(resolve, 500))
//     return {
//       success: true,
//       message: "User deleted successfully",
//     }
//   },
// }
