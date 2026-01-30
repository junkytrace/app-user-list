"use client"

import { User } from "../types"
import { useState, useEffect } from "react"

type UserListProps = {
  users: User[]
}

const FAVORITES_STORAGE_KEY = "user-favorites"

function loadFavoritesFromStorage(): Set<number> {
  if (typeof window === "undefined") {
    return new Set()
  }

  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (stored) {
      const favoritesArray = JSON.parse(stored) as number[]
      return new Set(favoritesArray)
    }
  } catch (error) {
    console.error("Ошибка при загрузке избранного из localStorage:", error)
  }

  return new Set()
}

function saveFavoritesToStorage(favorites: Set<number>) {
  if (typeof window === "undefined") {
    return
  }

  try {
    const favoritesArray = Array.from(favorites)
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritesArray))
  } catch (error) {
    console.error("Ошибка при сохранении избранного в localStorage:", error)
  }
}

// Этот компонент должен быть клиентским, потому что:
// 1) использует хуки React (`useState`, `useEffect`)
// 2) работает с браузерным API (`window`, `localStorage`)
// 3) обрабатывает клики и управляет локальным состоянием избранного

export const UserList = ({ users }: UserListProps) => {
  const [favorites, setFavorites] = useState<Set<number>>(() =>
    loadFavoritesFromStorage()
  )
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  useEffect(() => {
    if (favorites.size > 0 || localStorage.getItem(FAVORITES_STORAGE_KEY)) {
      saveFavoritesToStorage(favorites)
    }
  }, [favorites])

  const toggleFavorite = (userId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(userId)) {
        newFavorites.delete(userId)
      } else {
        newFavorites.add(userId)
      }
      return newFavorites
    })
  }

  const filteredUsers = showFavoritesOnly
    ? users.filter((user) => favorites.has(user.id))
    : users

  if (filteredUsers.length === 0) {
    return (
      <div className="w-full max-w-2xl space-y-3">
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              showFavoritesOnly
                ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {showFavoritesOnly ? "★ Показать всех" : "★ Только избранные"}
          </button>
        </div>
        <div className="w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
          <p className="text-gray-500">
            {showFavoritesOnly
              ? "Избранные пользователи не найдены"
              : "Пользователи не найдены"}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl space-y-3">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            showFavoritesOnly
              ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {showFavoritesOnly ? "★ Показать всех" : "★ Только избранные"}
        </button>
      </div>
      {filteredUsers.map((user) => {
        const isFavorite = favorites.has(user.id)
        return (
          <div
            key={user.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {user.name}
              </h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
            <button
              onClick={() => toggleFavorite(user.id)}
              className={`ml-4 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isFavorite
                  ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {isFavorite ? "★ В избранном" : "☆ В избранное"}
            </button>
          </div>
        )
      })}
    </div>
  )
}
