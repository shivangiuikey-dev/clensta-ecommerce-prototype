import { useState } from 'react'
import { PlusIcon } from '../components/Icons.jsx'

const faqData = [
  { cat: 'Orders', q: 'How long does delivery take?', a: 'Most orders ship within 24 hours and arrive in 2–5 business days depending on your city.' },
  { cat: 'Orders', q: 'Can I cancel or modify my order?', a: 'Yes, within 2 hours of placing it — after that it moves to packing and can\u2019t be changed.' },
  { cat: 'Orders', q: 'Do you offer cash on delivery?', a: 'Yes, cash on delivery is available for orders under ₹5,000 across most pin codes.' },
  { cat: 'Products', q: 'What does the "dose" on the label mean?', a: 'It\u2019s the exact percentage of the hero active ingredient in that formula — the same number our formulation team uses internally.' },
  { cat: 'Products', q: 'Are Clensta products dermatologist tested?', a: 'Every formula is reviewed and patch-tested by a certified dermatologist before launch.' },
  { cat: 'Products', q: 'Is Clensta cruelty-free?', a: 'Yes, no product or ingredient is tested on animals at any stage.' },
  { cat: 'Returns', q: 'What is your return policy?', a: 'Unopened products can be returned within 15 days of delivery for a full refund.' },
  { cat: 'Returns', q: 'What if my product arrives damaged?', a: 'Reach out within 48 hours with a photo and we\u2019ll ship a free replacement.' },
  { cat: 'Tools', q: 'Is the AI Skin Analyzer free to use?', a: 'Yes, it\u2019s free and unlimited — we don\u2019t store your uploaded photos after analysis.' },
  { cat: 'Tools', q: 'How does the Smart Refill Reminder estimate usage?', a: 'It uses bottle size and your typical daily dose to estimate remaining days, refined as you keep using it.' },
]

const cats = ['All', 'Orders', 'Products', 'Returns', 'Tools']

export default function FAQ() {
  const [activeCat, setActiveCat] = useState('All')
  const [openIndex, setOpenIndex] = useState(0)

  const filtered = activeCat === 'All' ? faqData : faqData.filter((f) => f.cat === activeCat)

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / FAQ</div>
        <h1>Frequently asked questions</h1>
        <p className="lede">Can't find your answer? Reach us on the Contact page.</p>
      </div>

      <div className="container section-tight" style={{ maxWidth: 760 }}>
        <div className="faq-cats">
          {cats.map((c) => (
            <button key={c} className={`faq-cat-btn ${activeCat === c ? 'active' : ''}`} onClick={() => { setActiveCat(c); setOpenIndex(0) }}>
              {c}
            </button>
          ))}
        </div>

        <div>
          {filtered.map((f, i) => (
            <div className={`faq-item ${openIndex === i ? 'open' : ''}`} key={f.q}>
              <button className="faq-q" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                {f.q}
                <PlusIcon />
              </button>
              <div className="faq-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
