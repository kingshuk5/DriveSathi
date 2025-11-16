"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import PassengerHeader from "@/components/passenger-header"
import RideSearchForm from "@/components/ride-search-form"
import AvailableRides from "@/components/available-rides"
import BookedRides from "@/components/booked-rides"

export default function PassengerDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"search" | "booked" | "transactions">("search")
  const [searchParams, setSearchParams] = useState({
    from: "",
    to: "",
    date: "",
  })

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "passenger")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== "passenger") {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PassengerHeader user={user} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Find Your Ride</h1>
          <p className="text-gray-600">Search and book affordable rides with verified drivers</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          {(["search", "booked", "transactions"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                if (tab === "transactions") {
                  router.push("/passenger/transactions")
                } else {
                  setActiveTab(tab)
                }
              }}
              className={`px-4 py-3 font-medium capitalize border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab === "search" && "Search Rides"}
              {tab === "booked" && "My Bookings"}
              {tab === "transactions" && "Transactions"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "search" && (
          <>
            <RideSearchForm onSearch={setSearchParams} />
            <AvailableRides searchParams={searchParams} />
          </>
        )}
        {activeTab === "booked" && <BookedRides />}
      </main>
    </div>
  )
}



// "use client"

// import { useAuth } from "@/lib/auth-context"
// import { useRouter } from "next/navigation"
// import { useEffect, useState } from "react"
// import PassengerHeader from "@/components/passenger-header"
// import RideSearchForm from "@/components/ride-search-form"
// import AvailableRides from "@/components/available-rides"
// import BookedRides from "@/components/booked-rides"

// export default function PassengerDashboard() {
//   const { user, isLoading } = useAuth()
//   const router = useRouter()
//   const [activeTab, setActiveTab] = useState<"search" | "booked">("search")
//   const [searchParams, setSearchParams] = useState({
//     from: "",
//     to: "",
//     date: "",
//   })

//   useEffect(() => {
//     if (!isLoading && (!user || user.role !== "passenger")) {
//       router.push("/login")
//     }
//   }, [user, isLoading, router])

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading...</p>
//         </div>
//       </div>
//     )
//   }

//   if (!user || user.role !== "passenger") {
//     return null
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <PassengerHeader user={user} />

//       <main className="max-w-7xl mx-auto px-6 py-8">
//         <div className="mb-8">
//           <h1 className="text-2xl font-bold text-gray-900 mb-6">Find Your Ride</h1>
//           <p className="text-gray-600">Search and book affordable rides with verified drivers</p>
//         </div>

//         {/* Navigation Tabs */}
//         <div className="flex gap-4 mb-8 border-b border-gray-200">
//           {(["search", "booked"] as const).map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-3 font-medium capitalize border-b-2 transition-colors ${
//                 activeTab === tab
//                   ? "border-blue-600 text-blue-600"
//                   : "border-transparent text-gray-600 hover:text-gray-900"
//               }`}
//             >
//               {tab === "search" && "Search Rides"}
//               {tab === "booked" && "My Bookings"}
//             </button>
//           ))}
//         </div>

//         {/* Tab Content */}
//         {activeTab === "search" && (
//           <>
//             <RideSearchForm onSearch={setSearchParams} />
//             <AvailableRides searchParams={searchParams} />
//           </>
//         )}
//         {activeTab === "booked" && <BookedRides />}
//       </main>
//     </div>
//   )
// }
