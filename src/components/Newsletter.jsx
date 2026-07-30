import { useState } from 'react'
import { useToast } from '../context/ToastContext.jsx'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const { showToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    showToast('You\u2019re on the list — check your inbox')
    setEmail('')
  }

  return (
    <div className="newsletter">
      <div>
        <span className="eyebrow" style={{ color: '#C99A3E' }}>Refill reminders, dosed weekly</span>
        <h2>Get the label before the launch</h2>
        <p>New dose ratios, restock alerts and 10% off your first order — no spam, just the science.</p>
      </div>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
        />
        <button type="submit" className="btn btn-accent">Subscribe</button>
      </form>
    </div>
  )
}
