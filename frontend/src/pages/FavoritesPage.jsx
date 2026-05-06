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

  if (loading)
    return (
      <section className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={`skeleton-${index}`} className="card animate-pulse border-white/5">
            <div className="h-6 w-1/3 rounded-full bg-emerald-200/35" />
            <div className="mt-4 h-24 w-full rounded-2xl bg-black/35" />
          </div>
        ))}
      </section>
    )

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-10">
      <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-black/65 via-black/35 to-transparent p-8">
        <div className="auth-blob -left-24 top-[10%] h-52 w-52 bg-teal-400/55" aria-hidden />
        <span className="badge border-black/65 bg-black/70 text-emerald-100">Your grove</span>
        <div className="relative z-[1] mt-4 space-y-3">
          <h1 className="text-4xl font-bold">Favorites grove</h1>
          <p className="text-emerald-100/80">
            Every treasured artist nests here — add notes like moss on branches and prune when playlists thin out.
          </p>
          <div className="flex flex-wrap gap-2 text-sm text-emerald-100/70">
            <span className="rounded-full border border-white/20 px-3 py-1">Entries: {favorites.length}</span>
            <span className="rounded-full border border-white/20 px-3 py-1">Live sync</span>
          </div>
        </div>
      </header>

      {error ? (
        <p className="rounded-2xl border border-red-400/40 bg-red-900/40 px-4 py-3 text-center text-sm text-red-100">{error}</p>
      ) : null}

      {favorites.length === 0 ? (
        <div className="card border-dashed border-emerald-200/40 text-center text-emerald-100/80">
          <p className="text-lg font-semibold text-[var(--color-brand-glow)]">No favorites yet</p>
          <p className="mt-2 text-sm">Add artists from any detail page to watch this grove bloom.</p>
        </div>
      ) : null}

      <div className="space-y-4">
        {favorites.map((item) => (
          <article key={item._id} className="card border-white/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/70">Artist link</p>
                <p className="break-all text-xl font-semibold text-[var(--color-brand-glow)]">{item.artistId}</p>
              </div>
              <span className="rounded-full border border-white/25 px-4 py-1 text-xs text-emerald-100/80">
                Added • {new Date(item.dateAdded || item.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="mt-4">
              {editingId === item._id ? (
                <div className="space-y-3 rounded-2xl border border-emerald-200/35 bg-black/35 p-4">
                  <label className="text-sm font-semibold text-emerald-100">Listening notes</label>
                  <textarea
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    rows={4}
                    className="input-field resize-none text-sm leading-relaxed"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => saveEdit(item._id)} className="btn-primary">
                      Save changes
                    </button>
                    <button type="button" onClick={() => setEditingId(null)} className="btn-secondary">
                      Cancel edits
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4 text-emerald-100/85">
                  {item.notes || 'No leafy notes scribbled yet — tap edit to jot thoughts.'}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => startEdit(item)} className="btn-secondary">
                {editingId === item._id ? 'Editing…' : 'Annotate grove'}
              </button>
              <button type="button" onClick={() => handleDelete(item._id)} className="btn-danger">
                Remove from grove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
