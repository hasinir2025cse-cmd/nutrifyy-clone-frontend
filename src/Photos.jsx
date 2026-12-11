import { useEffect, useState } from 'react'
import GridMotion from './components/GridMotion'
function Photos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=30')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then(setPhotos)
      .catch(() => setError('Unable to load photos. Please check your internet connection.'))
      .finally(() => setLoading(false))
  }, [])
  return (
    <main className="page photos-page">
      <h1>Photos</h1>
      <p className="page-subtitle">Explore the photo collection</p>
      {loading && <p>Loading photos...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <GridMotion items={photos.map(p => ({ image: p.url, title: p.title }))} />}
    </main>
  )
}
export default Photos
