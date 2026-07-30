import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-shell container section text-center">
      <span className="eyebrow" style={{ justifyContent: 'center' }}>Error 404</span>
      <h1 style={{ fontSize: '2.4rem', margin: '10px 0' }}>This page wasn't in the dose.</h1>
      <p style={{ maxWidth: 420, margin: '0 auto 24px' }}>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn btn-accent">Back to home</Link>
    </div>
  )
}
