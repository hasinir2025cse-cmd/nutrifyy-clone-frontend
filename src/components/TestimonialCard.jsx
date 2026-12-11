import './TestimonialCard.css'

function TestimonialCard({ quote, name, role, initials = 'G' }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <p className="testimonial-quote">“{quote}”</p>
      <div className="testimonial-person">
        <span className="testimonial-avatar">{initials}</span>
        <span><strong>{name}</strong><small>{role}</small></span>
      </div>
    </article>
  )
}

export default TestimonialCard
