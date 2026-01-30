"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useState } from "react"

// Этот компонент должен быть клиентским, потому что:
// 1) использует клиентские хуки (`useState`, `useEffect`, `useCallback`)
// 2) использует навигационные хуки `useRouter` и `useSearchParams` из `next/navigation`
// 3) управляет вводом в поле поиска и обновляет URL без перезагрузки страницы

export const SearchInput = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") || ""
  )

  const handleSearch = useCallback(
    (value: string) => {
      setSearchValue(value)
      const params = new URLSearchParams(searchParams.toString())

      if (value.trim()) {
        params.set("search", value.trim())
      } else {
        params.delete("search")
      }

      router.push(`?${params.toString()}`, { scroll: false })
    },
    [router, searchParams]
  )

  return (
    <div className="w-full max-w-2xl">
      <input
        type="text"
        placeholder="Поиск по имени или email..."
        value={searchValue}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg shadow-sm text-gray-900 placeholder:text-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
    </div>
  )
}
