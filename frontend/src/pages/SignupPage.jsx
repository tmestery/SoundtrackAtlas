import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SignupPage() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const rippleStyles = useMemo(
    () => [
      { top: '22%', left: '12%', size: '9rem', delay: '0s' },
      { top: '48%', left: '42%', size: '7rem', delay: '1s' },
      { top: '28%', left: '70%', size: '6rem', delay: '2s' },
      { top: '68%', left: '18%', size: '7.5rem', delay: '1.5s' },
    ],
    []
  )

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signup(form)
      navigate('/', { replace: true })
    } catch (submitError) {
      setError(submitError?.response?.data?.error || submitError.message || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto flex max-w-5xl flex-col-reverse gap-12 lg:flex-row lg:items-stretch lg:justify-between">
      <div className="flex w-full flex-1 items-stretch">
        <form className="card-solid flex h-full w-full flex-col gap-7 border-emerald-200/80 shadow-[0_25px_60px_-20px_rgb(27_127_94_/_40%)]" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <span className="badge border-black/70 bg-black/85 text-emerald-100">Create access</span>
            <div>
              <h2 className="text-3xl font-bold">Join the grove</h2>
              <p className="text-sm text-slate-600">
                Unlock favorites, luminous profiles, and a mint-kissed atlas built for obsessive listeners.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <label className="block text-sm font-semibold text-[var(--color-brand-forest)]">
              Username
              <input
                type="text"
                required
                value={form.username}
                placeholder="TapeDeckHero"
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                className="mt-2 input-field-light"
              />
            </label>
            <label className="block text-sm font-semibold text-[var(--color-brand-forest)]">
              Email address
              <input
                type="email"
                required
                value={form.email}
                placeholder="you@tapemail.com"
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                className="mt-2 input-field-light"
              />
            </label>
            <label className="block text-sm font-semibold text-[var(--color-brand-forest)]">
              Password (8+ characters)
              <input
                type="password"
                required
                minLength={8}
                value={form.password}
                placeholder="Dreamy grove phrase"
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                className="mt-2 input-field-light"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-dashed border-emerald-400/70 bg-emerald-50/80 p-4 text-sm text-[var(--color-brand-deep)] shadow-inner shadow-emerald-100/70">
            <p className="font-semibold">Why sign up?</p>
            <p className="mt-2 text-emerald-900/85">
              Save eras, jot notes beside artists, sync profile highlights, and let the grove remember your grooves.
            </p>
          </div>

          {error ? (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>
          ) : null}

          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Growing your grove…' : 'Bloom my credentials'}
          </button>

          <p className="text-center text-sm text-slate-600">
            Already tuned in?{' '}
            <Link to="/login" className="font-semibold text-[var(--color-brand-leaf)] underline-offset-4 hover:underline">
              Wander back through login
            </Link>
          </p>
        </form>
      </div>

      <div className="auth-hero lg:max-w-xl">
        <span className="pointer-events-none absolute inset-6 -z-[1] rounded-[2rem] border border-emerald-200/25 animate-pulse sm:inset-8" />

        <div className="pointer-events-none absolute inset-x-[-8%] top-[-2%] -z-[2] h-80 overflow-hidden blur-3xl sm:h-96">
          {rippleStyles.map((bubble) => (
            <span
              key={`${bubble.top}-${bubble.left}`}
              className="auth-bubble absolute rounded-full bg-gradient-to-br from-[var(--color-brand-leaf)]/90 to-transparent opacity-85"
              style={{
                width: bubble.size,
                height: bubble.size,
                top: bubble.top,
                left: bubble.left,
                animation: `pulse-breathe 14s ease-in-out ${bubble.delay} infinite alternate`,
              }}
            />
          ))}
        </div>

        <div className="relative z-[2] flex h-full flex-col justify-between gap-10">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-emerald-100/85">New growth</p>
            <h1 className="text-4xl font-bold md:text-[2.8rem]">Sprout playlists that move with you.</h1>
            <p className="text-emerald-50/85">
              Organic motion, luminous greens, curated decades — signup keeps your listening trail rooted in mossy velvet
              and mint airwaves.
            </p>
          </div>

          <div className="auth-marquee-wrapper overflow-hidden rounded-3xl border border-white/25 bg-black/45 p-4 backdrop-blur">
            <div className="auth-marquee">
              {[...Array(2)].flatMap((_item, duplication) =>
                ['Indie grove', 'Lo-fi emerald', 'Chill canopy', 'Neon orchard', 'Future fern'].map((tag, idx) => (
                  <span
                    key={`${duplication}-${idx}`}
                    className="mr-6 inline-flex whitespace-nowrap rounded-full border border-white/35 bg-emerald-100/75 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-brand-deep)]"
                  >
                    {tag}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/20 bg-black/35 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-emerald-100/65">Momentum</p>
              <p className="mt-4 text-3xl font-semibold text-[var(--color-brand-glow)]">Synced</p>
              <p className="text-sm text-emerald-50/70">Realtime favorites + timelines</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-black/35 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-emerald-100/65">Profile glow</p>
              <p className="mt-4 text-3xl font-semibold text-[var(--color-brand-glow)]">Adaptive</p>
              <p className="text-sm text-emerald-50/70">Charts shift with saving habits</p>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes pulse-breathe {
            0% {
              transform: scale(0.85) rotate(6deg);
              opacity: 0.45;
            }
            50% {
              transform: scale(1.08) rotate(-4deg);
              opacity: 0.85;
            }
            100% {
              transform: scale(0.95) rotate(10deg);
              opacity: 0.55;
            }
          }

          .auth-marquee-wrapper {
            position: relative;
          }

          .auth-marquee {
            display: flex;
            gap: 0.75rem;
            width: fit-content;
            animation: marquee 18s linear infinite;
          }

          @keyframes marquee {
            from {
              transform: translateX(0%);
            }
            to {
              transform: translateX(-50%);
            }
          }
        `}
      </style>
    </section>
  )
}
