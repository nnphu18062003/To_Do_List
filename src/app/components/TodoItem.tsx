"use client"

import { CheckCircle2, Circle, Calendar, Trash2, Edit2, X, Save } from "lucide-react"
import { format } from "date-fns"
import { useState, useTransition } from "react"
import { toggleStatus, deleteTodo, updateTodo } from "../actions"

type Todo = {
  id: string
  text: string
  status: string
  deadline: Date | null
  finishedTime: Date | null
  createdAt: Date
}

type TodoItemProps = {
  todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editDeadline, setEditDeadline] = useState(
    todo.deadline ? new Date(todo.deadline).toISOString().slice(0, 16) : ""
  )
  const [isPending, startTransition] = useTransition()

  const isDone = todo.status === "done"
  const isOverdue = todo.deadline && new Date(todo.deadline) < new Date() && !isDone

  const formatDateForInput = (date: Date | null) => {
    if (!date) return ""
    return new Date(date).toISOString().slice(0, 16)
  }

  const handleSave = () => {
    startTransition(async () => {
      await updateTodo(todo.id, editText, editDeadline || null, null)
      setIsEditing(false)
    })
  }

  const handleToggle = () => {
    startTransition(async () => {
      await toggleStatus(todo.id, todo.status)
    })
  }

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa công việc này?")) {
      startTransition(async () => {
        await deleteTodo(todo.id)
      })
    }
  }

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl p-4 border-2 border-pink-300 shadow-md">
        <div className="space-y-3">
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 text-gray-800"
            placeholder="Nội dung công việc"
          />
          <input
            type="datetime-local"
            value={editDeadline}
            onChange={(e) => setEditDeadline(e.target.value)}
            className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 text-gray-800"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Hủy
            </button>
            <button
              onClick={handleSave}
              disabled={isPending}
              className="px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-lg hover:from-pink-500 hover:to-purple-500 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Lưu
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`group bg-white rounded-xl p-4 border transition-all duration-200 hover:shadow-lg ${
        isDone
          ? "border-green-200 bg-green-50/30"
          : isOverdue
          ? "border-red-200 bg-red-50/30"
          : "border-pink-200 hover:border-pink-300"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          disabled={isPending}
          className={`mt-1 transition-all duration-200 ${
            isDone ? "text-green-500" : "text-gray-300 hover:text-pink-500"
          }`}
        >
          {isDone ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-gray-800 font-medium ${
              isDone ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap gap-3 mt-2 text-sm">
            {todo.deadline && (
              <span
                className={`flex items-center gap-1 ${
                  isOverdue ? "text-red-600 font-semibold" : "text-gray-500"
                }`}
              >
                <Calendar className="w-4 h-4" />
                {format(new Date(todo.deadline), "HH:mm dd/MM/yyyy")}
              </span>
            )}
            {todo.finishedTime && (
              <span className="text-green-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Hoàn thành: {format(new Date(todo.finishedTime), "dd/MM HH:mm")}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-400 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
            title="Chỉnh sửa"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Xóa"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

