import { useEffect, useState } from 'react'
import { listFavorites, removeFavorite, updateFavorite } from '../api/favoritesApi'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [draftNote, setDraftNote] = useState('')

  async function loadFavorites() {
    try {
      setLoading(true)
      setError('')
      const data = await listFavorites()
      setFavorites(data)
    } catch (_error) {
      setError('Unable to load favorites.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFavorites()
  }, [])

  async function handleDelete(id) {
    try {
      await removeFavorite(id)
      setFavorites((prev) => prev.filter((item) => item._id !== id))
    } catch (_error) {
      setError('Unable to remove favorite.')
    }
  }

  function startEdit(item) {
    setEditingId(item._id)
    setDraftNote(item.notes || '')
  }

  async function saveEdit(id) {
    try {
      const updated = await updateFavorite(id, { notes: draftNote })
      setFavorites((prev) => prev.map((item) => (item._id === id ? updated : item)))
      setEditingId(null)
      setDraftNote('')
    } catch (_error) {
      setError('Unable to update note.')
    }
  }

  if (loading) return <div className="p-6">Loading favorites...</div>

  return (
    <section className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Favorites</h1>
      {error && <p className="mb-4 text-red-600">{error}</p>}
      {favorites.length === 0 && <p>No favorites yet.</p>}

      <div className="space-y-3">
        {favorites.map((item) => (
          <article key={item._id} className="rounded border p-4">
            <p className="text-sm text-slate-500">Artist ID: {item.artistId}</p>
            <p className="text-sm text-slate-500">
              Added: {new Date(item.dateAdded || item.createdAt).toLocaleDateString()}
            </p>

            {editingId === item._id ? (
              <div className="mt-2 space-y-2">
                <textarea
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  className="w-full rounded border p-2"
                  rows={3}
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => saveEdit(item._id)}
                    className="rounded bg-blue-600 px-3 py-1 text-white"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded border px-3 py-1"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-2">{item.notes || 'No notes yet.'}</p>
            )}

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="rounded border px-3 py-1"
              >
                Edit Notes
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="rounded bg-red-600 px-3 py-1 text-white"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
