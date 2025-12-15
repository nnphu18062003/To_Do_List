"use client"

import { useState } from "react"
import Sidebar from "./Sidebar"
import Header from "./Header"
import TodoList from "./TodoList"
import AddTodoModal from "./AddTodoModal"

type Todo = {
  id: string
  text: string
  status: string
  deadline: Date | null
  finishedTime: Date | null
  createdAt: Date
}

type User = {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

type DashboardProps = {
  todos: Todo[]
  user: User
}

export default function Dashboard({ todos, user }: DashboardProps) {
  const [activeView, setActiveView] = useState("tasks")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex">
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        userName={user.name}
        userEmail={user.email}
        userImage={user.image}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header
          onAddClick={() => setIsAddModalOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto">
          <TodoList todos={todos} filter={activeView} searchQuery={searchQuery} />
        </div>
      </div>

      {/* Add Todo Modal */}
      <AddTodoModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  )
}

