import './FeatureCard.css'

function FeatureCard({ icon = '✦', title, description, tag = 'FEATURE' }) {
  return (
    <article className="feature-card">
      <div className="feature-card-top">
        <span className="feature-card-icon" aria-hidden="true">{icon}</span>
        <span className="feature-card-tag">{tag}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
