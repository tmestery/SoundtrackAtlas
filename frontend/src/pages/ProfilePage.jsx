import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAuth } from '../context/AuthContext'
import { listFavorites } from '../api/favoritesApi'
import { changePassword, deleteAccount, getProfile, updateProfile } from '../api/profileApi'
import { generateProfileInsights } from '../api/aiApi'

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
  const [aiGoal, setAiGoal] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState(null)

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

  async function handleGenerateInsights() {
    try {
      setError('')
      setAiLoading(true)
      const data = await generateProfileInsights({ goal: aiGoal })
      setAiResult(data)
    } catch (requestError) {
      setError(requestError?.response?.data?.error || 'Unable to generate AI insights.')
    } finally {
      setAiLoading(false)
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

        <article className="card space-y-5 lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="badge border-emerald-500/35 bg-black/65 text-emerald-100">AI taste coach</span>
              <h2 className="mt-3 text-xl font-semibold text-[var(--color-brand-glow)]">Groq listening strategy</h2>
              <p className="mt-1 text-sm text-emerald-100/75">
                Uses your profile + favorites to generate a persona summary, next-track ideas, and a weekly challenge.
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border border-white/15 bg-black/35 p-4">
            <label className="block text-sm font-semibold text-emerald-100">
              Focus goal (optional)
              <textarea
                rows={3}
                maxLength={280}
                className="mt-2 input-field resize-none text-sm leading-relaxed"
                placeholder="Example: I want more workout energy but still keep alternative-rock roots."
                value={aiGoal}
                onChange={(e) => setAiGoal(e.target.value)}
              />
            </label>
            <button type="button" className="btn-primary" disabled={aiLoading} onClick={handleGenerateInsights}>
              {aiLoading ? 'Generating insights…' : 'Generate AI strategy'}
            </button>
          </div>

          {aiResult?.insights ? (
            <div className="space-y-4 rounded-3xl border border-emerald-200/35 bg-black/35 p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Persona summary</p>
                <p className="mt-2 text-emerald-100/90">{aiResult.insights.personaSummary || 'No summary returned.'}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Pattern highlights</p>
                <ul className="mt-2 space-y-2 text-sm text-emerald-100/85">
                  {(aiResult.insights.patterns || []).map((pattern) => (
                    <li key={pattern}>• {pattern}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Next recommendations</p>
                <div className="mt-2 grid gap-3 md:grid-cols-3">
                  {(aiResult.insights.nextRecommendations || []).map((item) => (
                    <article key={`${item.artist}-${item.track}`} className="rounded-2xl border border-white/10 bg-black/25 p-3">
                      <p className="font-semibold text-[var(--color-brand-glow)]">
                        {item.track || 'Untitled'} · {item.artist || 'Unknown artist'}
                      </p>
                      <p className="mt-2 text-xs text-emerald-100/75">{item.why || 'No reason provided.'}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Weekly challenge</p>
                <p className="mt-2 text-sm text-emerald-100/85">
                  {aiResult.insights.weeklyChallenge || 'No challenge returned.'}
                </p>
              </div>
            </div>
          ) : null}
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
