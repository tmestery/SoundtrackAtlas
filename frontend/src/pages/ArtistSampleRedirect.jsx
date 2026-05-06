import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ArtistSampleRedirect() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('Loading artist…')

  useEffect(() => {
    const id = import.meta.env.VITE_SAMPLE_ARTIST_ID
    if (id) {
      navigate(`/artists/${id}`, { replace: true })
    } else {
      setMessage('Set VITE_SAMPLE_ARTIST_ID in frontend/.env to a real artist _id from your database.')
    }
  }, [navigate])

  return (
    <div className="card-solid relative overflow-hidden text-center text-[var(--color-brand-deep)] shadow-[0_30px_70px_-35px_rgb(27_127_94_/_40%)]">
      <div className="auth-blob -left-24 top-[-20%] h-40 w-40 bg-emerald-200/65" aria-hidden />
      <div className="relative z-[1] space-y-4">
        <span className="badge border-emerald-500/35 bg-black/80 text-emerald-50">Redirecting</span>
        <p className="text-lg font-semibold">{message}</p>
        <p className="text-sm text-slate-600">Hang tight while we hop to the featured artist grove.</p>
      </div>
    </div>
  )
}
