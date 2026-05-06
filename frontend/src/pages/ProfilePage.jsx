import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAuth } from '../context/AuthContext'
import { listFavorites } from '../api/favoritesApi'
import { changePassword, deleteAccount, getProfile, updateProfile } from '../api/profileApi'

const COLORS = ['#0f5132', '#1b7f5e', '#34d399', '#bbf7d0', '#14532d', '#d1fae5']

function decadeFromArtistId(artistId) {
  if (!artistId) return 'Unknown'
  return 'Unknown'
}

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const [profile, setProfile] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ displayName: '', bio: '', avatarUrl: '', username: '' })
  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' })

  useEffect(() => {
    async function loadPage() {
      if (!user?.id) return
      try {
        const [profileData, favoritesData] = await Promise.all([getProfile(user.id), listFavorites()])
        setProfile(profileData)
        setFavorites(favoritesData)
        setForm({
          displayName: profileData.displayName || '',
          bio: profileData.bio || '',
          avatarUrl: profileData.avatarUrl || '',
          username: profileData.username || '',
        })
      } catch (_error) {
        setError('Unable to load profile information.')
      }
    }
    loadPage()
  }, [user?.id])

  const genreData = useMemo(() => {
    const genreCounts = favorites.reduce((acc, item) => {
      const genre = item.genre || 'Unknown'
      acc[genre] = (acc[genre] || 0) + 1
      return acc
    }, {})
    return Object.entries(genreCounts).map(([name, value]) => ({ name, value }))
  }, [favorites])

  const decadeData = useMemo(() => {
    const decadeCounts = favorites.reduce((acc, item) => {
      const decade = item.decade || decadeFromArtistId(item.artistId)
      acc[decade] = (acc[decade] || 0) + 1
      return acc
    }, {})
    return Object.entries(decadeCounts).map(([name, count]) => ({ name, count }))
  }, [favorites])

  async function handleSaveProfile(e) {
    e.preventDefault()
    try {
      const updated = await updateProfile(user.id, form)
      setProfile(updated)
      setEditing(false)
      setMessage('Profile updated.')
    } catch (_error) {
      setError('Unable to update profile.')
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault()
    try {
      await changePassword(user.id, passwordForm)
      setPasswordModalOpen(false)
      setPasswordForm({ currentPassword: '', newPassword: '' })
      setMessage('Password updated.')
    } catch (_error) {
      setError('Unable to change password.')
    }
  }

  async function handleDeleteAccount() {
    const confirmed = window.confirm('Delete your account permanently?')
    if (!confirmed) return
    try {
      await deleteAccount(user.id)
      logout()
    } catch (_error) {
      setError('Unable to delete account.')
    }
  }

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10">
      <header className="relative overflow-hidden rounded-[2.5rem] border border-emerald-200/40 bg-gradient-to-r from-black/65 via-black/35 to-transparent p-10 shadow-[0_35px_80px_-50px_rgb(134_239_172_/_45%)]">
        <span className="badge border-black/65 bg-black/70 text-emerald-100">Profile grove</span>
        <div className="relative z-[2] mt-4 space-y-3">
          <h1 className="text-4xl font-bold">Your listening canopy</h1>
          <p className="text-emerald-100/85">
            Balance profile roots with charts that swell from your favorites — emerald analytics for obsessed ears.
          </p>
          <span className="inline-flex rounded-full border border-emerald-200/40 px-4 py-1 text-xs text-emerald-100/85">
            Account role · {profile?.role || user?.role || 'listener'}
          </span>
        </div>
      </header>

      {error ? (
        <p className="rounded-2xl border border-red-400/40 bg-red-900/40 px-5 py-3 text-center text-sm text-red-100">{error}</p>
      ) : null}
      {message ? (
        <p className="rounded-2xl border border-emerald-400/35 bg-black/55 px-5 py-3 text-center text-sm text-emerald-100">{message}</p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="card space-y-5">
          <div className="mb-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-[var(--color-brand-glow)]">Identity sheet</h2>
            <button type="button" className="btn-secondary sm:self-auto" onClick={() => setEditing((prev) => !prev)}>
              {editing ? 'Cancel tweaks' : 'Edit profile moss'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4 rounded-3xl border border-white/15 bg-black/35 p-4">
              <input
                className="input-field"
                placeholder="Username"
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
              />
              <input
                className="input-field"
                placeholder="Display name"
                value={form.displayName}
                onChange={(e) => setForm((prev) => ({ ...prev, displayName: e.target.value }))}
              />
              <input
                className="input-field"
                placeholder="Avatar URL"
                value={form.avatarUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, avatarUrl: e.target.value }))}
              />
              <textarea
                rows={5}
                className="input-field resize-none leading-relaxed"
                placeholder="Tell your grove what you crave"
                value={form.bio}
                onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              />
              <button type="submit" className="btn-primary w-full justify-center">
                Anchor changes
              </button>
            </form>
          ) : (
            <div className="space-y-3 rounded-3xl border border-white/15 bg-black/35 p-4 text-emerald-100">
              <p>
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Username</span>{' '}
                <span className="block text-lg font-semibold text-[var(--color-brand-glow)]">{profile?.username || '—'}</span>
              </p>
              <p>
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Display name</span>{' '}
                <span className="block text-lg font-semibold text-[var(--color-brand-glow)]">{profile?.displayName || '—'}</span>
              </p>
              <p>
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Email vine</span>{' '}
                <span className="block text-lg font-semibold text-[var(--color-brand-glow)]">{profile?.email || user?.email || '—'}</span>
              </p>
              <p>
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Bio</span>{' '}
                <span className="mt-2 block text-sm text-emerald-50/80">{profile?.bio || '—'}</span>
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-secondary flex-1 basis-[200px]" onClick={() => setPasswordModalOpen(true)}>
              Change password
            </button>
            <button type="button" className="btn-danger flex-1 basis-[200px]" onClick={handleDeleteAccount}>
              Delete canopy
            </button>
          </div>
        </article>

        <article className="card space-y-4">
          <div>
            <span className="badge border-emerald-500/35 bg-black/65 text-emerald-100">Genre canopy</span>
            <h2 className="mt-3 text-xl font-semibold text-[var(--color-brand-glow)]">Favorites by genre</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={genreData} dataKey="value" nameKey="name" outerRadius={100}>
                  {genreData.map((entry, index) => (
                    <Cell key={`${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="card space-y-4 lg:col-span-2">
          <span className="badge border-black/65 bg-black/70 text-emerald-100">Decades pulsing</span>
          <h2 className="text-xl font-semibold text-[var(--color-brand-glow)]">Favorites by decade</h2>
          <div className="h-72 rounded-3xl border border-emerald-200/35 bg-black/35 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={decadeData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--color-brand-mint)" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur">
          <form
            onSubmit={handlePasswordChange}
            className="relative w-full max-w-md rounded-[1.75rem] border border-emerald-200/40 bg-[var(--color-brand-cream)] p-8 text-[var(--color-brand-deep)] shadow-[0_45px_90px_-50px_rgb(27_127_94_/_60%)]"
          >
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-emerald-200/60 blur-2xl" aria-hidden />
            <h3 className="relative text-xl font-bold">Renew your lock</h3>
            <p className="relative mt-1 text-sm text-slate-600">Swap credentials while moss still glows softly.</p>
            <label className="relative mt-5 block text-sm font-semibold text-[var(--color-brand-forest)]">
              Current password
              <input
                type="password"
                className="mt-2 input-field-light"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
                }
                required
              />
            </label>
            <label className="relative mt-4 block text-sm font-semibold text-[var(--color-brand-forest)]">
              New password
              <input
                type="password"
                minLength={8}
                className="mt-2 input-field-light"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                required
              />
            </label>
            <div className="relative mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setPasswordModalOpen(false)}>
                Never mind
              </button>
              <button type="submit" className="btn-primary">
                Seal vault
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
