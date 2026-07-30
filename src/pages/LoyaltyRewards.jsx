import { GiftIcon, CheckIcon } from '../components/Icons.jsx'
import { useCart } from '../context/CartContext.jsx'

const tiers = [
  { name: 'Sprout', min: 0, perks: ['1 point per ₹10 spent', 'Birthday surprise gift'] },
  { name: 'Bloom', min: 1000, perks: ['1.5 points per ₹10 spent', 'Early access to launches', 'Free sample with every order'] },
  { name: 'Canopy', min: 3000, perks: ['2 points per ₹10 spent', 'Free express shipping', 'Priority support line'] },
  { name: 'Evergreen', min: 6000, perks: ['3 points per ₹10 spent', 'Annual full-size gift', 'Dedicated skin consultant'] },
]

export default function LoyaltyRewards() {
  const { subtotal } = useCart()
  const lifetimeSpend = 1850 + subtotal // seed value + live cart for demo purposes
  const points = Math.round(lifetimeSpend / 10)

  const currentTierIndex = [...tiers].reverse().findIndex((t) => lifetimeSpend >= t.min)
  const activeIndex = tiers.length - 1 - currentTierIndex
  const nextTier = tiers[activeIndex + 1]
  const progressPct = nextTier
    ? Math.min(100, Math.round(((lifetimeSpend - tiers[activeIndex].min) / (nextTier.min - tiers[activeIndex].min)) * 100))
    : 100

  return (
    <div className="page-shell">
      <div className="container">
        <div className="tool-hero" style={{ marginTop: 32 }}>
          <div>
            <span className="eyebrow" style={{ color: '#C99A3E' }}>Tool 04 · Loyalty Rewards</span>
            <h1>Points that dose out like your serum does.</h1>
            <p>Every rupee spent earns points at a rate set by your tier — spend them on future orders, or save toward a free full-size product.</p>
          </div>
          <div style={{ background: 'rgba(242,240,232,0.08)', borderRadius: 20, padding: 28, textAlign: 'center' }}>
            <GiftIcon />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: '#fff', margin: '8px 0' }}>{points.toLocaleString()} pts</div>
            <p style={{ color: 'rgba(242,240,232,0.75)', marginBottom: 0, fontSize: '0.86rem' }}>≈ ₹{Math.round(points * 0.5)} in rewards</p>
          </div>
        </div>

        <section className="section-tight">
          <div className="section-head">
            <div>
              <span className="eyebrow">Your tier</span>
              <h2>{tiers[activeIndex].name} member</h2>
            </div>
            {nextTier && (
              <span className="result-count">₹{Math.max(0, nextTier.min - lifetimeSpend)} more to reach {nextTier.name}</span>
            )}
          </div>

          <div className="tier-track">
            {tiers.map((t, i) => (
              <div key={t.name} className={`tier-seg ${i <= activeIndex ? 'done' : ''}`} title={t.name} />
            ))}
          </div>
          {nextTier && (
            <div className="progress-track" style={{ marginBottom: 40 }}>
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          )}

          <div className="value-grid">
            {tiers.map((t, i) => (
              <div key={t.name} className={`tier-card ${i === activeIndex ? 'current' : ''}`}>
                {i === activeIndex && <span className="badge new" style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>Current</span>}
                <h3 style={{ fontSize: '1.1rem' }}>{t.name}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: 16 }}>₹{t.min.toLocaleString()}+ lifetime spend</p>
                <ul className="perk-list" style={{ textAlign: 'left' }}>
                  {t.perks.map((p) => <li key={p}><CheckIcon /> {p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section-tight section-alt" style={{ borderRadius: 'var(--radius-lg)', padding: 40 }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">Ways to earn</span>
              <h2>Stack points beyond checkout</h2>
            </div>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <span className="step-index" style={{ color: 'var(--guava)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>+50 pts</span>
              <h4 style={{ marginTop: 8 }}>Complete your skin profile</h4>
              <p style={{ fontSize: '0.86rem', marginBottom: 0 }}>Run the AI Skin Analyzer once for a one-time bonus.</p>
            </div>
            <div className="value-card">
              <span className="step-index" style={{ color: 'var(--guava)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>+30 pts</span>
              <h4 style={{ marginTop: 8 }}>Leave a verified review</h4>
              <p style={{ fontSize: '0.86rem', marginBottom: 0 }}>Rate any product 15 days after delivery.</p>
            </div>
            <div className="value-card">
              <span className="step-index" style={{ color: 'var(--guava)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>+100 pts</span>
              <h4 style={{ marginTop: 8 }}>Refer a friend</h4>
              <p style={{ fontSize: '0.86rem', marginBottom: 0 }}>Both of you earn once their first order ships.</p>
            </div>
            <div className="value-card">
              <span className="step-index" style={{ color: 'var(--guava)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>+20 pts</span>
              <h4 style={{ marginTop: 8 }}>Set a refill reminder</h4>
              <p style={{ fontSize: '0.86rem', marginBottom: 0 }}>Turn on reminders for any product you repurchase.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
