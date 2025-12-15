"use client"

import { Home, Star, Calendar, CheckSquare, LogOut } from "lucide-react"
import { handleSignOut } from "../actions"

type SidebarProps = {
  activeView: string
  onViewChange: (view: string) => void
  userName?: string | null
  userEmail?: string | null
  userImage?: string | null
}

export default function Sidebar({ activeView, onViewChange, userName, userEmail, userImage }: SidebarProps) {
  const menuItems = [
    { id: "my-day", label: "Ngày của tôi", icon: Home, color: "bg-blue-100" },
    { id: "important", label: "Quan trọng", icon: Star, color: "bg-pink-100" },
    { id: "planned", label: "Đã lên kế hoạch", icon: Calendar, color: "bg-purple-100" },
    { id: "tasks", label: "Tất cả công việc", icon: CheckSquare, color: "bg-green-100" },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50 min-h-screen p-6 flex flex-col border-r border-pink-200/50">
      {/* User Info */}
      <div className="mb-8 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-pink-200/30 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          {userImage ? (
            <img src={userImage} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-pink-300" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-300 to-purple-300 flex items-center justify-center text-white font-bold text-lg shadow-md">
              {userName?.charAt(0).toUpperCase() || "U"}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-800 truncate">{userName || "User"}</p>
            <p className="text-xs text-gray-500 truncate">{userEmail}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? `${item.color} text-gray-800 shadow-md border-2 border-white/50`
                  : "text-gray-600 hover:bg-white/40 hover:text-gray-800"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-pink-600" : "text-gray-500"}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Logout Button */}
      <form action={handleSignOut} className="mt-auto">
        <button
          type="submit"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200 border border-transparent hover:border-red-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </form>
    </div>
  )
}

