import { Link } from 'react-router-dom'
import DoseChip from '../components/DoseChip.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { ArrowRight, SunIcon, BellIcon, GiftIcon } from '../components/Icons.jsx'
import { categories, products, reviews } from '../data/products.js'

const featured = products.filter((p) => p.tags.includes('Bestseller')).slice(0, 4)
const newArrivals = products.filter((p) => p.tags.includes('New')).slice(0, 4)

export default function Home() {
  return (
    <div className="page-shell">
      {/* Hero */}
      <section className="hero container">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Clensta - Product Prototype by SHIVANGI UIKEY</span>
            <h1>
              Skincare with the <em>exact dose</em> printed on the label.
            </h1>
            <p className="lede">
              Clensta actives are titrated, not guessed — every serum, sunscreen and
              wash tells you precisely what percentage you're putting on your skin,
              so you can build a routine on facts instead of marketing.
            </p>
            <div className="hero-cta-row">
              <Link to="/shop" className="btn btn-accent">Shop bestsellers <ArrowRight /></Link>
              <Link to="/ai-skin-analyzer" className="btn btn-outline">Analyse my skin</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><span className="num">4.6/5</span><span className="label">12k+ ratings</span></div>
              <div className="hero-stat"><span className="num">18</span><span className="label">dosed actives</span></div>
              <div className="hero-stat"><span className="num">0%</span><span className="label">parabens, always</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://placehold.co/900x1100/1F3A2E/F2F0E8?font=raleway&text=Clensta+Vitamin+C+Serum"
              alt="Clensta Vitamin C Dose Serum bottle"
            />
            <div className="float-chip c1"><DoseChip label="" variant="accent" /></div>
            <div className="float-chip c2"><DoseChip label="" /></div>
            <div className="float-chip c3"><DoseChip label="" variant="on-paper" /></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Shop by concern</span>
            <h2>Five categories, one dosage standard</h2>
          </div>
          <Link to="/shop" className="btn btn-ghost btn-sm">View all products <ArrowRight /></Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => <CategoryCard key={c.id} category={c} />)}
        </div>
      </section>

      {/* Featured products */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Most repurchased</span>
              <h2>Bestsellers this month</h2>
            </div>
            <Link to="/shop" className="btn btn-ghost btn-sm">See full shop <ArrowRight /></Link>
          </div>
          <div className="product-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Tools strip */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Beyond the bottle</span>
            <h2>Tools that do the thinking for you</h2>
          </div>
        </div>
        <div className="value-grid">
          <Link to="/ai-skin-analyzer" className="step-card">
            <span className="step-index">TOOL / 01</span>
            <h3 style={{ fontSize: '1.1rem' }}>AI Skin Analyzer</h3>
            <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>Upload a selfie, get a concern-mapped routine in under a minute.</p>
          </Link>
          <Link to="/uv-protection" className="step-card">
            <SunIcon />
            <h3 style={{ fontSize: '1.1rem', marginTop: 10 }}>UV Protection Assistant</h3>
            <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>Live UV index for your city with a reapplication timer.</p>
          </Link>
          <Link to="/refill-reminder" className="step-card">
            <BellIcon />
            <h3 style={{ fontSize: '1.1rem', marginTop: 10 }}>Smart Refill Reminder</h3>
            <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>We track usage rate and nudge you before you run dry.</p>
          </Link>
          <Link to="/loyalty" className="step-card">
            <GiftIcon />
            <h3 style={{ fontSize: '1.1rem', marginTop: 10 }}>Loyalty Rewards</h3>
            <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>Earn dose points on every order, unlock tiered perks.</p>
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Just launched</span>
              <h2>New arrivals</h2>
            </div>
            <Link to="/shop" className="btn btn-ghost btn-sm">Browse all <ArrowRight /></Link>
          </div>
          <div className="product-grid">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">12,400+ verified reviews</span>
            <h2>What the label actually delivers</h2>
          </div>
        </div>
        <div className="review-grid">
          {reviews.slice(0, 3).map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section container">
        <Newsletter />
      </section>
    </div>
  )
}
