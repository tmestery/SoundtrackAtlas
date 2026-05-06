import { Link } from 'react-router-dom'

export default function ServerErrorPage() {
  return (
    <section className="mx-auto max-w-xl rounded-lg border bg-white p-8 text-center">
      <h1 className="text-3xl font-bold">500 - Server Error</h1>
      <p className="mt-2 text-slate-600">
        Something went wrong on our side. Please try again in a moment.
      </p>
      <Link to="/" className="mt-5 inline-block rounded bg-blue-600 px-4 py-2 text-white">
        Return Home
      </Link>
    </section>
  )
}
