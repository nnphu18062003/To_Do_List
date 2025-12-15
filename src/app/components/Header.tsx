"use client"

import { Search, Plus } from "lucide-react"

type HeaderProps = {
  onAddClick: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export default function Header({ onAddClick, searchQuery, onSearchChange }: HeaderProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-pink-200/50 p-4 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm công việc..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Add Button */}
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-pink-500 hover:to-purple-500 transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          <span>Thêm mới</span>
        </button>
      </div>
    </div>
  )
}

