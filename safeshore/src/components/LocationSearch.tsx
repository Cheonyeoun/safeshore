"use client"

import { useState } from "react"

type Props = {
  onSearch: (location: string) => void
}

export default function LocationSearch({ onSearch }: Props) {
  const [value, setValue] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!value.trim()) return
    setLoading(true)
    await onSearch(value.trim())
    setLoading(false)
  }

  return (
    <div className="flex gap-3 mb-6">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search location"
        className="flex-1 border rounded px-4 py-2"
      />

      <button
        onClick={handleSearch}
        disabled={loading}
        className="bg-blue-600 text-white px-5 rounded"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  )
}
