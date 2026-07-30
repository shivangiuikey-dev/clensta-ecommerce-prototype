import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import DoseChip from '../components/DoseChip.jsx'
import StarRating from '../components/StarRating.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import { CheckIcon, MinusIcon, PlusIcon, HeartIcon } from '../components/Icons.jsx'
import { getProductBySlug, getRelated, reviews } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { addItem } = useCart()
  const { isWishlisted, toggle } = useWishlist()
  const { showToast } = useToast()

  const [activeImg, setActiveImg] = useState(0)
  const [size, setSize] = useState(product?.sizes[0])
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('desc')

  if (!product) return <Navigate to="/shop" replace />

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)
  const related = getRelated(product)
  const wished = isWishlisted(product.id)

  const handleAdd = () => {
    addItem(product, size, qty)
    showToast(`Added ${qty} × ${product.name} (${size}) to cart`)
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
        </div>
      </div>

      <div className="container section-tight">
        <div className="pd-grid">
          <div>
            <div className="pd-gallery-main">
              <img src={product.gallery[activeImg]} alt={product.name} />
            </div>
            <div className="pd-thumbs">
              {product.gallery.map((g, i) => (
                <button key={g + i} className={i === activeImg ? 'active' : ''} onClick={() => setActiveImg(i)}>
                  <img src={g} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="pd-info">
            <span className="product-cat">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="pd-rating-row">
              <StarRating rating={product.rating} />
              <span>{product.rating} · {product.reviews} reviews</span>
            </div>
            <div className="pd-price-row">
              <span className="price">₹{product.price}</span>
              <span className="mrp">₹{product.mrp}</span>
              {discount > 0 && <span className="discount">{discount}% off</span>}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>Inclusive of all taxes</p>

            <div className="pd-dose-row">
              <DoseChip label={`${product.active} ${product.dose}`} variant="accent" />
              <DoseChip label="Dermat tested" variant="on-paper" />
              <DoseChip label="Cruelty free" variant="on-paper" />
            </div>

            <p className="pd-desc">{product.description}</p>

            <div>
              <h4 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--font-mono)', color: 'var(--ink-soft)', marginBottom: 10 }}>Size</h4>
              <div className="size-row">
                {product.sizes.map((s) => (
                  <button key={s} className={`size-pill ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="qty-row">
              <div className="qty-stepper">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><MinusIcon /></button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity"><PlusIcon /></button>
              </div>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>In stock, dispatched in 24 hrs</span>
            </div>

            <div className="pd-actions">
              <button className="btn btn-accent" style={{ flex: 1 }} onClick={handleAdd}>Add to cart — ₹{product.price * qty}</button>
              <button className={`icon-btn ${wished ? 'active' : ''}`} style={{ width: 48, height: 48 }} onClick={() => { toggle(product.id); showToast(wished ? 'Removed from wishlist' : 'Saved to wishlist') }} aria-label="Toggle wishlist">
                <HeartIcon filled={wished} />
              </button>
            </div>

            <div className="pd-highlights">
              {product.highlights.map((h) => (
                <div className="pd-highlight" key={h}><CheckIcon /> {h}</div>
              ))}
            </div>

            <div className="pd-tabs">
              <button className={tab === 'desc' ? 'active' : ''} onClick={() => setTab('desc')}>How to use</button>
              <button className={tab === 'dose' ? 'active' : ''} onClick={() => setTab('dose')}>Dose diagram</button>
              <button className={tab === 'reviews' ? 'active' : ''} onClick={() => setTab('reviews')}>Reviews</button>
            </div>

            {tab === 'desc' && <p>{product.howToUse}</p>}

            {tab === 'dose' && (
              <div className="dose-diagram">
                <div className="dose-bar-row">
                  <span className="dose-bar-label">{product.active}</span>
                  <div className="dose-bar-track"><div className="dose-bar-fill" style={{ width: '78%' }} /></div>
                  <span className="dose-bar-value">{product.dose}</span>
                </div>
                <div className="dose-bar-row">
                  <span className="dose-bar-label">Carrier base</span>
                  <div className="dose-bar-track"><div className="dose-bar-fill" style={{ width: '60%' }} /></div>
                  <span className="dose-bar-value">Q.S.</span>
                </div>
                <div className="dose-bar-row">
                  <span className="dose-bar-label">Preservative</span>
                  <div className="dose-bar-track"><div className="dose-bar-fill" style={{ width: '12%' }} /></div>
                  <span className="dose-bar-value">0.4%</span>
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {reviews.slice(0, 2).map((r) => <ReviewCard key={r.id} review={r} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">You might also dose with</span>
                <h2>Recommended for you</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
