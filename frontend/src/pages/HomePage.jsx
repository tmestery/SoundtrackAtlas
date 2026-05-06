import { Link } from 'react-router-dom'

const decades = ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s']

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,_1fr)_320px] lg:items-center">
        <div className="space-y-5">
          <span className="badge">Welcome back · signed in zone</span>
          <div className="space-y-3">
            <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl">
              Wander decades of sound with lush maps and playlists.
            </h1>
            <p className="max-w-2xl text-lg text-emerald-100/80">
              The Soundtrack Atlas pairs forest-deep tones with airy mint highlights — pick an era below to
              cue your next groove.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/favorites" className="btn-primary">
              Explore favorites
            </Link>
            <Link to="/artists/sample" className="btn-secondary">
              Sample artist spotlight
            </Link>
          </div>
          <dl className="grid gap-4 pt-6 sm:grid-cols-3">
            <div className="card border-white/5 p-5">
              <dt className="text-xs uppercase tracking-[0.2em] text-emerald-200/70">Eras</dt>
              <dd className="mt-3 text-3xl font-semibold">{decades.length}+</dd>
              <p className="text-sm text-emerald-50/65">timeline chapters ready to unwrap</p>
            </div>
            <div className="card border-white/5 p-5">
              <dt className="text-xs uppercase tracking-[0.2em] text-emerald-200/70">Favorites sync</dt>
              <dd className="mt-3 text-3xl font-semibold">Live</dd>
              <p className="text-sm text-emerald-50/65">notes + dates stay with your account</p>
            </div>
            <div className="card border-white/5 p-5">
              <dt className="text-xs uppercase tracking-[0.2em] text-emerald-200/70">Profile insights</dt>
              <dd className="mt-3 text-3xl font-semibold">Visual</dd>
              <p className="text-sm text-emerald-50/65">genre + decade charts from your stash</p>
            </div>
          </dl>
        </div>
        <div className="card relative isolate overflow-hidden">
          <div className="auth-blob -left-8 top-[-30%] h-48 w-48 bg-emerald-200/55" />
          <div className="auth-blob auth-blob-delay bottom-[-20%] right-[-40%] h-56 w-56 bg-teal-500/55" />
          <div className="relative space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-100/65">Tonight’s mix</p>
            <div className="space-y-2">
              <p className="text-5xl font-bold text-[var(--color-brand-glow)]">Glowline</p>
              <p className="text-sm text-emerald-50/85">Neo-soul dusk · mint-fuelled BPM</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/35 p-3">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-emerald-200 to-teal-500" />
              <div>
                <p className="font-semibold">Atlas Session</p>
                <p className="text-xs text-emerald-100/70">Curated for deep listening</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-white/5 p-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="badge border-emerald-500/35 bg-black/35 text-[var(--color-brand-glow)]">
              Timeline view
            </span>
            <h2 className="mt-3 text-2xl font-bold">Ride the decades</h2>
          </div>
          <Link to="/faq" className="btn-outline-light mt-4 shrink-0 self-start sm:mt-0 sm:self-auto">
            Peek the FAQ booth
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {decades.map((decade) => (
            <div key={decade} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-emerald-200/40 hover:bg-white/[0.08]">
              <span className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">{decade}</span>
              <p className="mt-5 text-xl font-semibold text-white">{decade} explorers</p>
              <p className="mt-3 text-sm text-emerald-50/65">
                Layer artists, eras, and stories from this sonic slice.
              </p>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[var(--color-brand-deep)] via-[var(--color-brand-leaf)] to-[var(--color-brand-mint)] opacity-0 transition group-hover:opacity-90" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
