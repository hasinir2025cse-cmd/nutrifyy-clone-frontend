import { useEffect, useState } from 'react'

function Gallery() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos')
      .then((response) => response.json())
      .then((data) => {
        setPhotos(data.slice(0, 100))
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <main className="page"><h1>Gallery</h1><p>Loading images...</p></main>
  }

  return (
    <main className="page">
      <h1>Gallery</h1>
      <p className="gallery-note">Showing first 100 photos only.</p>
      <section className="gallery-grid">
        {photos.map((photo, index) => (
          index < 100 && (
            <article className="gallery-card" key={photo.id}>
              <img src={photo.thumbnailUrl} alt={photo.title} />
              <p>{photo.title}</p>
            </article>
          )
        ))}
      </section>
    </main>
  )
}

export default Gallery
