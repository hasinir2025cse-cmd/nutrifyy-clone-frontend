import './GridMotion.css'
function GridMotion({ items = [] }) {
  const columns = Array.from({ length: 5 }, (_, i) => items.filter((_, index) => index % 5 === i))
  return (
    <div className="grid-motion">
      {columns.map((column, i) => (
        <div className={`grid-motion-column grid-motion-column-${i + 1}`} key={i}>
          {[...column, ...column].map((item, index) => (
            <article className="grid-motion-tile" key={`${i}-${index}`}>
              <img src={item.image} alt={item.title || 'Gallery photo'} loading="lazy" />
              <span>{item.title}</span>
            </article>
          ))}
        </div>
      ))}
    </div>
  )
}
export default GridMotion
