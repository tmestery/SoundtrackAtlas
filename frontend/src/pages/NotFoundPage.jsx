import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl rounded-lg border bg-white p-8 text-center">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p className="mt-2 text-slate-600">The page you requested does not exist.</p>
      <Link to="/" className="mt-5 inline-block rounded bg-blue-600 px-4 py-2 text-white">
        Return Home
      </Link>
    </section>
  )
}
