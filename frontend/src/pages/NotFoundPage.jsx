import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[var(--color-brand-leaf)] via-[var(--color-brand-deep)] to-black p-12 text-center shadow-[0_35px_120px_-55px_rgb(134_239_172_/_60%)]">
      <div className="auth-blob left-4 top-[-20%] h-40 w-40 bg-emerald-200/65" />
      <div className="auth-blob auth-blob-delay bottom-[-30%] right-4 h-52 w-52 bg-teal-600/60" />
      <div className="relative z-[1] space-y-6">
        <span className="badge border-white/30 bg-black/40 text-[var(--color-brand-glow)]">Err 404</span>
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-100/65">Lost grove</p>
          <h1 className="mt-4 text-4xl font-bold">Signal dropped in the canopy</h1>
          <p className="mt-3 text-base text-emerald-50/85">The page drifted off the map — let’s guide you back toward the lit trail.</p>
        </div>
        <Link to="/" className="btn-primary">
          Return to the grove
        </Link>
      </div>
    </section>
  )
}
