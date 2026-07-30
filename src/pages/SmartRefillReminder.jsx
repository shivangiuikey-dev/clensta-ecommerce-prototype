import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BellIcon, PlusIcon, CheckIcon } from '../components/Icons.jsx'
import { products } from '../data/products.js'
import { useToast } from '../context/ToastContext.jsx'

const seedReminders = [
  { id: 'p1', usedPct: 78, dailyDoseMl: 1.2, cadenceDays: 30 },
  { id: 'p3', usedPct: 45, dailyDoseMl: 2.5, cadenceDays: 25 },
  { id: 'p10', usedPct: 20, dailyDoseMl: 0.8, cadenceDays: 45 },
]

export default function SmartRefillReminder() {
  const [reminders, setReminders] = useState(seedReminders)
  const [addable] = useState(products.filter((p) => !seedReminders.some((r) => r.id === p.id)).slice(0, 4))
  const { showToast } = useToast()

  const addReminder = (id) => {
    if (reminders.some((r) => r.id === id)) return
    setReminders((prev) => [...prev, { id, usedPct: 5, dailyDoseMl: 1, cadenceDays: 30 }])
    showToast('Refill reminder set')
  }

  const daysLeft = (r) => Math.max(1, Math.round(((100 - r.usedPct) / 100) * r.cadenceDays))

  return (
    <div className="page-shell">
      <div className="container">
        <div className="tool-hero" style={{ marginTop: 32 }}>
          <div>
            <span className="eyebrow" style={{ color: '#C99A3E' }}>Tool 03 · Smart Refill Reminder</span>
            <h1>Never dry-run your routine again.</h1>
            <p>We estimate your usage rate from bottle size and daily dose, then nudge you 3 days before you're due to run out.</p>
          </div>
          <div style={{ background: 'rgba(242,240,232,0.08)', borderRadius: 20, padding: 28, textAlign: 'center' }}>
            <BellIcon />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: '#fff', margin: '8px 0' }}>{reminders.length} active</div>
            <p style={{ color: 'rgba(242,240,232,0.75)', marginBottom: 0, fontSize: '0.86rem' }}>reminders tracking usage</p>
          </div>
        </div>

        <section className="section-tight">
          <div className="section-head">
            <div>
              <span className="eyebrow">Tracking now</span>
              <h2>Your active reminders</h2>
            </div>
          </div>

          {reminders.map((r) => {
            const product = products.find((p) => p.id === r.id)
            if (!product) return null
            const left = daysLeft(r)
            const urgent = left <= 7
            return (
              <div className="reminder-card" key={r.id}>
                <img src={product.image} alt={product.name} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '0.98rem', color: 'var(--ink)' }}>{product.name}</h4>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                    {r.usedPct}% used · ~{r.dailyDoseMl}ml/day
                  </span>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${r.usedPct}%`, background: urgent ? 'var(--guava)' : 'var(--forest)' }} />
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${urgent ? 'sale' : ''}`}>{left} days left</span>
                  {urgent && (
                    <Link to={`/product/${product.slug}`} className="btn btn-accent btn-sm" style={{ marginTop: 8, display: 'inline-flex' }}>
                      Reorder now
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </section>

        <section className="section-tight section-alt" style={{ borderRadius: 'var(--radius-lg)', padding: 36 }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">Add a reminder</span>
              <h2>Track a product you already use</h2>
            </div>
          </div>
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {addable.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-media"><img src={p.image} alt={p.name} /></div>
                <div className="product-body">
                  <span className="product-cat">{p.category}</span>
                  <h3 className="product-name">{p.name}</h3>
                  <button className="btn btn-outline btn-sm btn-block" onClick={() => addReminder(p.id)}>
                    {reminders.some((r) => r.id === p.id) ? <><CheckIcon /> Tracking</> : <><PlusIcon /> Set reminder</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
