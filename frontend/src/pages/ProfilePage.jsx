import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAuth } from '../context/AuthContext'
import { listFavorites } from '../api/favoritesApi'
import { changePassword, deleteAccount, getProfile, updateProfile } from '../api/profileApi'

const COLORS = ['#2563eb', '#9333ea', '#0d9488', '#f59e0b', '#e11d48', '#14b8a6']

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
    <section className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-3xl font-bold">User Profile</h1>
      {error && <p className="mb-3 text-red-600">{error}</p>}
      {message && <p className="mb-3 text-green-700">{message}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded border p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Profile Details</h2>
            <button
              type="button"
              className="rounded border px-3 py-1"
              onClick={() => setEditing((prev) => !prev)}
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <input
                className="w-full rounded border p-2"
                placeholder="Username"
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
              />
              <input
                className="w-full rounded border p-2"
                placeholder="Display Name"
                value={form.displayName}
                onChange={(e) => setForm((prev) => ({ ...prev, displayName: e.target.value }))}
              />
              <input
                className="w-full rounded border p-2"
                placeholder="Avatar URL"
                value={form.avatarUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, avatarUrl: e.target.value }))}
              />
              <textarea
                className="w-full rounded border p-2"
                placeholder="Bio"
                rows={4}
                value={form.bio}
                onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              />
              <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
                Save Profile
              </button>
            </form>
          ) : (
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Username:</span> {profile?.username || '—'}
              </p>
              <p>
                <span className="font-semibold">Display Name:</span> {profile?.displayName || '—'}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {profile?.email || user?.email || '—'}
              </p>
              <p>
                <span className="font-semibold">Bio:</span> {profile?.bio || '—'}
              </p>
            </div>
          )}

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              className="rounded bg-slate-800 px-3 py-1 text-white"
              onClick={() => setPasswordModalOpen(true)}
            >
              Change Password
            </button>
            <button
              type="button"
              className="rounded bg-red-600 px-3 py-1 text-white"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>
          </div>
        </article>

        <article className="rounded border p-4">
          <h2 className="mb-2 text-xl font-semibold">Favorites by Genre</h2>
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

        <article className="rounded border p-4 lg:col-span-2">
          <h2 className="mb-2 text-xl font-semibold">Favorites by Decade</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={decadeData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handlePasswordChange} className="w-full max-w-md rounded bg-white p-4">
            <h3 className="mb-2 text-lg font-semibold">Change Password</h3>
            <input
              type="password"
              className="mb-2 w-full rounded border p-2"
              placeholder="Current password"
              value={passwordForm.currentPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
              }
            />
            <input
              type="password"
              className="mb-4 w-full rounded border p-2"
              placeholder="New password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="rounded border px-3 py-1"
              >
                Cancel
              </button>
              <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-white">
                Update
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
