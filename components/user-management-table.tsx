"use client"

import { useState } from "react"

interface User {
  id: string
  name: string
  email: string
  joinDate: string
  status: "active" | "inactive" | "suspended"
  rides?: number
  rating?: number
}

interface UserManagementTableProps {
  userType: "passenger" | "driver"
}

export default function UserManagementTable({ userType }: UserManagementTableProps) {
  const [users] = useState<User[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      joinDate: "2024-01-15",
      status: "active",
      rides: userType === "driver" ? 45 : 12,
      rating: userType === "driver" ? 4.8 : undefined,
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      joinDate: "2024-02-20",
      status: "active",
      rides: userType === "driver" ? 32 : 8,
      rating: userType === "driver" ? 4.6 : undefined,
    },
    {
      id: "3",
      name: "Bob Johnson",
      email: "bob@example.com",
      joinDate: "2024-03-10",
      status: "inactive",
      rides: userType === "driver" ? 15 : 3,
      rating: userType === "driver" ? 4.2 : undefined,
    },
  ])

  const [selectedUsers, setSelectedUsers] = useState<string[]>([])

  const toggleSelectUser = (id: string) => {
    setSelectedUsers((prev) => (prev.includes(id) ? prev.filter((u) => u !== id) : [...prev, id]))
  }

  const toggleSelectAll = () => {
    setSelectedUsers(selectedUsers.length === users.length ? [] : users.map((u) => u.id))
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold capitalize">{userType} Management</h2>
        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
          Add {userType}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === users.length && users.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 cursor-pointer"
                />
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Email</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Join Date</th>
              {userType === "driver" && (
                <>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Rides</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Rating</th>
                </>
              )}
              {userType === "passenger" && <th className="text-left py-3 px-4 font-medium text-gray-600">Rides</th>}
              <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => toggleSelectUser(user.id)}
                    className="w-4 h-4 cursor-pointer"
                  />
                </td>
                <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                <td className="py-3 px-4 text-gray-600">{user.email}</td>
                <td className="py-3 px-4 text-gray-600">{user.joinDate}</td>
                {userType === "driver" && (
                  <>
                    <td className="py-3 px-4 text-gray-900">{user.rides}</td>
                    <td className="py-3 px-4">
                      <span className="text-green-600 font-medium">★ {user.rating}</span>
                    </td>
                  </>
                )}
                {userType === "passenger" && <td className="py-3 px-4 text-gray-900">{user.rides}</td>}
                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      user.status === "active"
                        ? "bg-green-100 text-green-700"
                        : user.status === "inactive"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button className="text-blue-600 hover:underline text-sm font-medium">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUsers.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
          <p className="text-sm font-medium text-blue-900">{selectedUsers.length} users selected</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm bg-white border border-blue-200 rounded hover:bg-blue-50">
              Suspend
            </button>
            <button className="px-3 py-1 text-sm bg-white border border-blue-200 rounded hover:bg-blue-50">
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
