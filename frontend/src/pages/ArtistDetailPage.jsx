import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import apiClient from '../api/client'
import { addFavorite } from '../api/favoritesApi'

export default function ArtistDetailPage() {
  const { id } = useParams()
  const [artist, setArtist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function fetchArtist() {
      try {
        setLoading(true)
        setError('')
        const { data } = await apiClient.get(`/artists/${id}`)
        setArtist(data)
      } catch (_error) {
        setError('Unable to load artist details.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchArtist()
    }
  }, [id])

  async function handleAddFavorite() {
    if (!artist?._id) return
    try {
      await addFavorite({ artistId: artist._id })
      setMessage('Added to favorites.')
    } catch (_error) {
      setMessage('Could not add favorite.')
    }
  }

  if (loading) return <div className="p-6">Loading artist...</div>
  if (error) return <div className="p-6 text-red-600">{error}</div>
  if (!artist) return <div className="p-6">Artist not found.</div>

  return (
    <section className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{artist.name}</h1>
        <button
          type="button"
          onClick={handleAddFavorite}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Add to Favorites
        </button>
      </div>

      <p className="mb-4 text-slate-700">{artist.biography || 'No biography available.'}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded border p-4">
          <h2 className="font-semibold">Genre</h2>
          <p>{artist.genre || 'Unknown'}</p>
        </div>
        <div className="rounded border p-4">
          <h2 className="font-semibold">Decade</h2>
          <p>{artist.decade || 'Unknown'}</p>
        </div>
      </div>

      {Array.isArray(artist.relatedArtists) && artist.relatedArtists.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-2 text-xl font-semibold">Related Artists</h2>
          <ul className="list-disc pl-6">
            {artist.relatedArtists.map((related) => (
              <li key={related}>{related}</li>
            ))}
          </ul>
        </div>
      )}

      {message && <p className="mt-4 text-sm text-slate-600">{message}</p>}
    </section>
  )
}
