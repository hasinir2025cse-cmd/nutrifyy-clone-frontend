import { useState } from 'react'
import './NewsletterForm.css'

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div>
        <h3>Stay in the loop</h3>
        <p>Enter your email to try this reusable React form component.</p>
      </div>
      <div className="newsletter-controls">
        <input
          type="email"
          value={email}
          onChange={(event) => { setEmail(event.target.value); setSubmitted(false) }}
          placeholder="Enter your email"
          aria-label="Email address"
          required
        />
        <button type="submit">Subscribe</button>
      </div>
      {submitted && <p className="newsletter-success" role="status">Thanks! Form submitted successfully.</p>}
    </form>
  )
}

export default NewsletterForm
