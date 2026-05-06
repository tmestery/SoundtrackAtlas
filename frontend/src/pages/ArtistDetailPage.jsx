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
  const [trackTitleDraft, setTrackTitleDraft] = useState('')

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

  useEffect(() => {
    setTrackTitleDraft('')
  }, [artist?._id])

  async function handleAddFavorite() {
    if (!artist?._id) return
    try {
      await addFavorite({
        artistId: artist._id,
        trackTitle: trackTitleDraft,
        artistName: artist.name,
        genre: artist.genre,
        decade: artist.decade,
      })
      setMessage('Added to favorites with your spotlight track.')
      setTrackTitleDraft('')
    } catch (error) {
      const duplicate = error?.response?.status === 409
      setMessage(
        duplicate
          ? 'This artist is already in your grove. Open Favorites to add a track title or tweak notes.'
          : 'Could not add favorite.'
      )
    }
  }

  if (loading) {
    return (
      <div className="card flex items-center justify-between gap-4 py-10">
        <div>
          <div className="h-4 w-48 animate-pulse rounded-full bg-emerald-400/30" />
          <div className="mt-6 h-24 w-full animate-pulse rounded-2xl bg-white/5" />
        </div>
        <div className="h-28 w-28 rounded-3xl bg-gradient-to-br from-[var(--color-brand-leaf)]/40 to-transparent blur-sm" />
      </div>
    )
  }
  if (error)
    return (
      <div className="card border border-red-400/40 bg-red-900/30 text-center text-emerald-50">
        <p className="text-lg font-semibold text-[var(--color-brand-glow)]">Signal dropped</p>
        <p className="mt-2 text-emerald-100/80">{error}</p>
      </div>
    )
  if (!artist) return <div className="card text-center text-emerald-100/80">Artist not found.</div>

  return (
    <section className="relative mx-auto max-w-5xl space-y-10">
      <div className="auth-blob -left-20 top-[8%] h-40 w-40 bg-emerald-200/50" aria-hidden />

      <article className="card relative isolate overflow-hidden">
        <div className="absolute inset-0 opacity-70">
          <div className="h-full bg-gradient-to-r from-transparent via-black/65 to-transparent" />
        </div>

        <div className="relative z-[2] grid gap-8 lg:grid-cols-[1.05fr_auto] lg:items-center">
          <div className="space-y-6">
            <span className="badge border-black/70 bg-black/80 text-emerald-100">Artist dossier</span>
            <div>
              <h1 className="text-4xl font-bold">{artist.name}</h1>
              <p className="mt-4 text-emerald-100/80">{artist.biography || 'No biography available.'}</p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Genre', value: artist.genre || 'Unknown' },
                { label: 'Decade pulse', value: artist.decade || 'Unknown scene' },
                { label: 'Related artists', value: artist.relatedArtists?.length || 0 },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <dt className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">{item.label}</dt>
                  <dd className="mt-3 text-xl font-semibold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-emerald-200/40 bg-gradient-to-br from-[var(--color-brand-deep)] via-emerald-800/65 to-transparent p-6 text-emerald-100">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/80">Glowline pick</p>
              <div className="mt-8 h-44 rounded-3xl bg-gradient-to-br from-[var(--color-brand-mint)]/80 to-teal-500/65 shadow-[inset_0_0_30px_rgb(134_239_172_/_30%)]" />
            </div>
            <label className="flex flex-col gap-2 rounded-3xl border border-white/15 bg-black/35 px-5 py-4 text-sm text-emerald-100">
              Spotlight track (saved with this favorite)
              <input
                type="text"
                value={trackTitleDraft}
                onChange={(e) => setTrackTitleDraft(e.target.value)}
                className="input-field text-base font-semibold text-white"
                placeholder="e.g., Midnight orchard session"
              />
              <span className="text-xs font-normal text-emerald-100/65">Genre and decade copy over from this dossier.</span>
            </label>
            <button type="button" onClick={handleAddFavorite} className="btn-primary w-full justify-center py-4 text-lg">
              Add to Favorites
            </button>
          </div>
        </div>
      </article>

      {Array.isArray(artist.relatedArtists) && artist.relatedArtists.length > 0 ? (
        <div className="card border-emerald-200/35">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="badge border-emerald-500/35 bg-black/65 text-emerald-100">Branch network</span>
              <h2 className="mt-3 text-2xl font-bold">Related artists</h2>
              <p className="text-sm text-emerald-100/70">Nearby foliage on the sonic map.</p>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {artist.relatedArtists.map((related) => (
              <li
                key={related}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/35 p-4 text-emerald-100"
              >
                <span className="mt-1 h-10 w-1 rounded-full bg-gradient-to-b from-transparent via-[var(--color-brand-glow)] to-transparent" />
                <div>
                  <p className="text-lg font-semibold text-[var(--color-brand-glow)]">{related}</p>
                  <p className="text-sm text-emerald-50/65">Companion wavelength</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {message ? (
        <p className="rounded-2xl border border-emerald-200/35 bg-black/45 px-4 py-3 text-center text-sm text-emerald-100">
          {message}
        </p>
      ) : null}
    </section>
  )
}
