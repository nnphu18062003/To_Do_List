"use client"

import { useState } from "react"
import TodoItem from "./TodoItem"
import { Filter, SortAsc } from "lucide-react"

type Todo = {
  id: string
  text: string
  status: string
  deadline: Date | null
  finishedTime: Date | null
  createdAt: Date
}

type TodoListProps = {
  todos: Todo[]
  filter: string
}

type TodoListPropsWithSearch = TodoListProps & { searchQuery: string }

export default function TodoList({ todos, filter, searchQuery }: TodoListPropsWithSearch) {
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  // Apply filters
  let filteredTodos = todos.filter((todo) => {
    const matchSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    const matchStatus = statusFilter === "all" || todo.status === statusFilter
    return matchSearch && matchStatus
  })

  // Apply sorting
  filteredTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
    if (sortBy === "deadline") {
      if (!a.deadline) return 1
      if (!b.deadline) return -1
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    }
    return 0
  })

  // Apply view filter (my-day, important, planned, tasks)
  if (filter === "my-day") {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    filteredTodos = filteredTodos.filter((todo) => {
      if (todo.deadline) {
        const deadline = new Date(todo.deadline)
        deadline.setHours(0, 0, 0, 0)
        return deadline.getTime() === today.getTime()
      }
      return false
    })
  } else if (filter === "important") {
    // For now, we'll consider todos with deadlines as important
    filteredTodos = filteredTodos.filter((todo) => todo.deadline !== null)
  } else if (filter === "planned") {
    filteredTodos = filteredTodos.filter((todo) => todo.deadline !== null && todo.status === "pending")
  }
  // "tasks" shows all todos

  const pendingTodos = filteredTodos.filter((t) => t.status === "pending")
  const completedTodos = filteredTodos.filter((t) => t.status === "done")

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-pink-200">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border-none outline-none text-gray-700 font-medium cursor-pointer"
          >
            <option value="all">Tất cả</option>
            <option value="pending">Chưa xong</option>
            <option value="done">Đã xong</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-pink-200">
          <SortAsc className="w-4 h-4 text-gray-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border-none outline-none text-gray-700 font-medium cursor-pointer"
          >
            <option value="newest">Mới nhất</option>
            <option value="deadline">Hạn chót</option>
          </select>
        </div>
      </div>

      {/* Pending Todos */}
      {pendingTodos.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-400"></span>
            Chưa hoàn thành ({pendingTodos.length})
          </h3>
          <div className="space-y-3">
            {pendingTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Todos */}
      {completedTodos.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            Đã hoàn thành ({completedTodos.length})
          </h3>
          <div className="space-y-3">
            {completedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredTodos.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-block p-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl">
            <p className="text-gray-500 text-lg">Không có công việc nào</p>
            <p className="text-gray-400 text-sm mt-2">Hãy thêm công việc mới để bắt đầu!</p>
          </div>
        </div>
      )}
    </div>
  )
}

