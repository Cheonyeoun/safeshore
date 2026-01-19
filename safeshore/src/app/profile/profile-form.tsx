"use client"

import { useState } from "react"

type Props = {
  name: string
  email: string
  location: string
}

export default function ProfileForm({ name, email, location }: Props) {
  const [newName, setNewName] = useState(name)
  const [newLocation, setNewLocation] = useState(location)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newName,
          location: newLocation,
        }),
      })

      if (!res.ok) {
        throw new Error("Update failed")
      }

      setSuccess("Profile updated successfully")
    } catch {
      setError("Could not update profile")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleUpdate}
      className="bg-white p-6 rounded-lg shadow max-w-md"
    >
      {success && (
        <p className="text-green-600 mb-4 text-sm">{success}</p>
      )}
      {error && (
        <p className="text-red-600 mb-4 text-sm">{error}</p>
      )}

      <div className="mb-4">
        <label className="block text-sm mb-1">Name</label>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Email</label>
        <input
          type="email"
          value={email}
          disabled
          className="w-full p-2 border rounded bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Location</label>
        <input
          type="text"
          value={newLocation}
          onChange={(e) => setNewLocation(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-[#0878c7] text-white px-4 py-2 rounded hover:opacity-90"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  )
}
