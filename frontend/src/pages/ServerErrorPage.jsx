import { Link } from 'react-router-dom'

export default function ServerErrorPage() {
  return (
    <section className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-red-200/50 bg-gradient-to-br from-red-900/60 via-[var(--color-brand-deep)] to-black p-12 text-center shadow-[0_35px_130px_-55px_rgb(248_113_113_/_60%)]">
      <div className="auth-blob left-[-10%] top-10 h-52 w-52 bg-red-300/40 blur-2xl" />
      <div className="auth-blob auth-blob-delay right-[-15%] bottom-6 h-56 w-56 bg-emerald-200/55" />
      <div className="relative z-[1] space-y-6">
        <span className="badge border-red-200/40 bg-red-900/40 text-red-100">Err 500</span>
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-100/70">Server hiccup</p>
          <h1 className="mt-4 text-4xl font-bold">Branches tangled for a moment</h1>
          <p className="mt-3 text-base text-emerald-50/85">
            Our engineers are clearing the trail. Try again shortly or head back to safer ground.
          </p>
        </div>
        <Link to="/" className="btn-primary">
          Wander home
        </Link>
      </div>
    </section>
  )
}
