import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext.jsx'

export default function Login() {
  const [tab, setTab] = useState('login')
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast(tab === 'login' ? 'Logged in — UI-only prototype' : 'Account created — UI-only prototype')
    navigate('/')
  }

  return (
    <div className="page-shell auth-shell">
      <div className="auth-card form-card fade-up">
        <div className="auth-tabs">
          <button className={tab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>Log in</button>
          <button className={tab === 'signup' ? 'active' : ''} onClick={() => setTab('signup')}>Sign up</button>
        </div>

        <form onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <div className="form-row"><label>Full name</label><input required placeholder="Ananya Rao" /></div>
          )}
          <div className="form-row"><label>Email</label><input type="email" required placeholder="you@email.com" /></div>
          <div className="form-row"><label>Password</label><input type="password" required placeholder="••••••••" /></div>
          {tab === 'login' && (
            <div style={{ textAlign: 'right', marginBottom: 18 }}>
              <a href="#" style={{ fontSize: '0.82rem', color: 'var(--guava)' }}>Forgot password?</a>
            </div>
          )}
          <button className="btn btn-primary btn-block" type="submit">
            {tab === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <div className="auth-divider">or continue with</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-ghost btn-block" onClick={() => showToast('Google sign-in — UI-only prototype')}>Google</button>
          <button className="btn btn-ghost btn-block" onClick={() => showToast('Apple sign-in — UI-only prototype')}>Apple</button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.82rem', marginTop: 22, marginBottom: 0 }}>
          {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <a href="#" onClick={(e) => { e.preventDefault(); setTab(tab === 'login' ? 'signup' : 'login') }} style={{ color: 'var(--forest)', fontWeight: 600 }}>
            {tab === 'login' ? 'Sign up' : 'Log in'}
          </a>
        </p>
      </div>
    </div>
  )
}
