import { Link } from 'react-router-dom'

const decades = ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s']

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome to The Soundtrack Atlas</h1>
        <p className="mt-2 text-slate-600">
          Explore artists, genres, and eras through a full-stack music discovery platform.
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-xl font-semibold">Timeline View</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {decades.map((decade) => (
            <div key={decade} className="rounded border bg-slate-50 p-3">
              <p className="font-medium">{decade}</p>
              <p className="text-sm text-slate-500">Browse artists and genres from this era.</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/login" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Login
        </Link>
        <Link to="/signup" className="rounded border px-4 py-2 hover:bg-slate-100">
          Create Account
        </Link>
      </div>
    </section>
  )
}
