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

  return <div className="p-6 text-slate-600">{message}</div>
}
