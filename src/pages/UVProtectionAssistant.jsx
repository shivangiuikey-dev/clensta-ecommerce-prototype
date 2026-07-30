import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SunIcon, BellIcon, ArrowRight } from '../components/Icons.jsx'
import DoseChip from '../components/DoseChip.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

const cities = [
  { name: 'Udaipur', uv: 9 },
  { name: 'Jaipur', uv: 8 },
  { name: 'Mumbai', uv: 7 },
  { name: 'Bengaluru', uv: 6 },
  { name: 'Delhi', uv: 8 },
]

const sunscreens = products.filter((p) => p.category === 'sun')

function uvLevel(uv) {
  if (uv <= 2) return { label: 'Low', color: '#1F3A2E', reapply: 180 }
  if (uv <= 5) return { label: 'Moderate', color: '#C99A3E', reapply: 120 }
  if (uv <= 7) return { label: 'High', color: '#E2536B', reapply: 90 }
  return { label: 'Very High', color: '#c53f56', reapply: 60 }
}

export default function UVProtectionAssistant() {
  const [city, setCity] = useState(cities[0])
  const level = uvLevel(city.uv)
  const [remaining, setRemaining] = useState(level.reapply)
  const [running, setRunning] = useState(false)

  useEffect(() => setRemaining(level.reapply), [city])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  const pct = useMemo(() => Math.max(0, Math.round((remaining / level.reapply) * 100)), [remaining, level])
  const mins = String(Math.floor(remaining / 60)).padStart(2, '0')
  const secs = String(remaining % 60).padStart(2, '0')

  return (
    <div className="page-shell">
      <div className="container">
        <div className="tool-hero" style={{ marginTop: 32 }}>
          <div>
            <span className="eyebrow" style={{ color: '#C99A3E' }}>Tool 02 · UV Protection Assistant</span>
            <h1>Know your UV index before you step out.</h1>
            <p>Pick your city for today's simulated UV index, then start a reapplication timer dosed to that intensity.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
              {cities.map((c) => (
                <button
                  key={c.name}
                  className="btn btn-sm"
                  style={{
                    background: c.name === city.name ? '#fff' : 'transparent',
                    color: c.name === city.name ? 'var(--forest)' : '#fff',
                    borderColor: 'rgba(242,240,232,0.4)',
                  }}
                  onClick={() => { setCity(c); setRunning(false) }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="uv-gauge">
            <div style={{ background: 'rgba(242,240,232,0.08)', borderRadius: 20, padding: 24, textAlign: 'center' }}>
              <SunIcon style={{ color: level.color }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.6rem', color: '#fff', margin: '8px 0' }}>{city.uv}</div>
              <div className="badge" style={{ background: level.color, color: '#fff' }}>{level.label} — {city.name}</div>
              <div className="uv-scale">
                <span style={{ background: '#1F3A2E' }} />
                <span style={{ background: '#C99A3E' }} />
                <span style={{ background: '#E2536B' }} />
                <span style={{ background: '#c53f56' }} />
              </div>
              <p style={{ color: 'rgba(242,240,232,0.7)', fontSize: '0.78rem', marginBottom: 0 }}>Low · Moderate · High · Very High</p>
            </div>
          </div>
        </div>

        <div className="section-tight">
          <div className="pd-grid" style={{ alignItems: 'flex-start' }}>
            <div className="dose-diagram">
              <div className="section-head" style={{ marginBottom: 18 }}>
                <div>
                  <span className="eyebrow">Reapplication timer</span>
                  <h3 style={{ margin: '4px 0 0', fontSize: '1.3rem' }}>Dosed to {city.name}'s UV level</h3>
                </div>
              </div>
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', color: 'var(--forest)', fontWeight: 600 }}>
                  {mins}:{secs}
                </div>
                <div className="progress-track" style={{ maxWidth: 320, margin: '16px auto' }}>
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 14 }}>
                  <button className="btn btn-accent btn-sm" onClick={() => setRunning((r) => !r)}>
                    {running ? 'Pause' : 'Start'} timer
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => { setRemaining(level.reapply); setRunning(false) }}>
                    Reset
                  </button>
                </div>
                <p style={{ fontSize: '0.82rem', marginTop: 16, marginBottom: 0 }}>
                  <BellIcon width={14} height={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  We'll remind you to reapply every {Math.round(level.reapply / 60)} minutes at this UV level.
                </p>
              </div>
            </div>

            <div>
              <span className="eyebrow">Recommended for today</span>
              <h3 style={{ margin: '6px 0 18px', fontSize: '1.3rem' }}>SPF for {level.label.toLowerCase()} UV</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {sunscreens.map((p) => (
                  <Link to={`/product/${p.slug}`} key={p.id} className="reminder-card" style={{ textDecoration: 'none' }}>
                    <img src={p.image} alt={p.name} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--ink)' }}>{p.name}</h4>
                      <DoseChip label={`SPF ${p.dose}`} />
                    </div>
                    <span className="price">₹{p.price}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="section-tight">
          <div className="section-head">
            <div>
              <span className="eyebrow">Full SPF range</span>
              <h2>Shop sun protection</h2>
            </div>
            <Link to="/shop?category=sun" className="btn btn-ghost btn-sm">View category <ArrowRight /></Link>
          </div>
          <div className="product-grid">
            {sunscreens.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>
    </div>
  )
}
