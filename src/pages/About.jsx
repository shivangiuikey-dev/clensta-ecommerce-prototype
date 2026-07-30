const values = [
  { title: 'Dose over hype', body: 'Every active is printed at its real percentage — no proprietary blends hiding a 0.1% dusting of the hero ingredient.' },
  { title: 'Built for Indian skin', body: 'Formulated and tested for the heat, humidity and pollution levels of Indian cities, not adapted from a European base.' },
  { title: 'Dermatologist reviewed', body: 'Every formula is reviewed by a certified dermatologist before it reaches a shelf.' },
  { title: 'Radically transparent', body: 'From INCI lists to batch testing, we publish what most brands keep behind a QR code nobody scans.' },
]

const timeline = [
  { year: '2018', text: 'Clensta launches with One Wash, an antibacterial fabric wash for gym kits and hostels.' },
  { year: '2020', text: 'Expands into hygiene essentials as sanitisation becomes a household priority.' },
  { year: '2023', text: 'Launches a dosed skincare line, starting with Niacinamide 10% + Zinc 1%.' },
  { year: '2026', text: 'Crosses 12,000 verified reviews and builds AI-assisted routine tools.' },
]

const team = [
  { name: 'Rhea Kapoor', role: 'Co-founder & CEO' },
  { name: 'Arjun Sethi', role: 'Co-founder & Head of Formulation' },
  { name: 'Dr. Naina Shah', role: 'Consulting Dermatologist' },
  { name: 'Vikram Oberoi', role: 'Head of Product' },
]

export default function About() {
  return (
    <div className="page-shell">
      <div className="container section">
        <div className="about-hero">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Our story</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>We put the dosage back on the label.</h1>
          <p className="lede" style={{ margin: '0 auto' }}>
            Clensta started with a simple frustration: skincare labels that say "enriched with Vitamin C"
            but never say how much. We build products — and the tools around them — on exact numbers instead.
          </p>
        </div>

        <div className="value-grid">
          {values.map((v) => (
            <div className="value-card" key={v.title}>
              <h4 style={{ fontSize: '1rem' }}>{v.title}</h4>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Since 2018</span><h2>How we got here</h2></div>
          </div>
          <div className="timeline">
            {timeline.map((t) => (
              <div className="timeline-item" key={t.year}>
                <div className="timeline-year">{t.year}</div>
                <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">The people behind the dose</span><h2>Leadership</h2></div>
          </div>
          <div className="team-grid">
            {team.map((m) => (
              <div className="team-card" key={m.name}>
                <img src={`https://placehold.co/400x400/DCE4DC/14231D?font=raleway&text=${encodeURIComponent(m.name.split(' ').map(n=>n[0]).join(''))}`} alt={m.name} />
                <h4>{m.name}</h4>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
