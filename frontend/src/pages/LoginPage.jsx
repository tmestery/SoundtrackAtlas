import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login({ email, password })
      navigate('/', { replace: true })
    } catch (submitError) {
      setError(submitError?.response?.data?.error || submitError.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-12 lg:flex-row lg:items-stretch lg:justify-between">
      <div className="auth-hero">
        <span className="auth-blob -left-16 top-[12%] -z-[2] h-72 w-72 bg-emerald-200/65" aria-hidden />
        <span className="auth-blob auth-blob-delay -z-[2] right-[-8%] top-[52%] h-64 w-64 bg-teal-500/65" aria-hidden />
        <span className="auth-orbit-ring" aria-hidden />

        <div className="relative z-[2] flex h-full flex-col justify-between gap-10">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-100/85">Soundtrack atlas</p>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold leading-snug md:text-[2.85rem]">Slide back into rhythm.</h1>
              <p className="text-lg text-emerald-50/80">
                Your listening history, favorites, and profile insights glide together in mossy grooves and luminous
                highlights.
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/15 bg-black/35 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-[var(--color-brand-glow)]">Live waveform</p>
            <div className="flex h-28 items-end justify-between gap-2">
              {Array.from({ length: 16 }).map((_, index) => (
                <span
                  key={`bar-${index}`}
                  style={{ animationDelay: `${index * 0.07}s`, height: `${24 + index * 3}px` }}
                  className="auth-wave w-[6px] rounded-full bg-gradient-to-t from-[var(--color-brand-deep)] via-[var(--color-brand-leaf)] to-[var(--color-brand-mint)] opacity-95"
                />
              ))}
            </div>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Genres synced', stat: '50+' },
              { label: 'Favorites secured', stat: 'End-to-end' },
              { label: 'Ambient motion', stat: 'Active' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-black/35 p-4 text-sm">
                <dt className="text-emerald-100/70">{item.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-[var(--color-brand-glow)]">{item.stat}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="w-full flex-1">
        <form
          className="card-solid flex h-full flex-col gap-6 border border-emerald-200/70 shadow-[0_25px_60px_-20px_rgb(134_239_172_/_40%)]"
          onSubmit={handleSubmit}
        >
          <div className="space-y-3">
            <span className="badge border-emerald-500/35 bg-black/70 text-emerald-100">Member access</span>
            <div>
              <h2 className="text-3xl font-bold">Sign in</h2>
              <p className="text-sm text-slate-600">Welcome — pick up where your favorites left off.</p>
            </div>
          </div>
          <div className="space-y-5">
            <label className="block text-sm font-semibold text-[var(--color-brand-forest)]">
              Email address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@playlist.io"
                className="mt-2 input-field-light"
              />
            </label>
            <label className="block text-sm font-semibold text-[var(--color-brand-forest)]">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="mt-2 input-field-light"
              />
            </label>
          </div>
          {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p> : null}
          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Logging you in…' : 'Unlock my atlas'}
          </button>
          <p className="text-center text-sm text-slate-600">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-[var(--color-brand-leaf)] underline-offset-4 hover:underline">
              Spin up an account
            </Link>
          </p>
        </form>
      </div>
    </section>
  )
}
