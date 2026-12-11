import './StatsCard.css'

function StatsCard({ value, label, description }) {
  return (
    <article className="stats-card">
      <strong>{value}</strong>
      <h3>{label}</h3>
      <p>{description}</p>
    </article>
  )
}

export default StatsCard
